// 예약 신청 저장소 연결부.
// 데이터베이스와 문자 발송 업체가 아직 정해지지 않아, 지금은 환경 변수로 지정한 주소(웹훅)로
// 신청 내용을 넘기는 방식만 있습니다. 저장소가 정해지면 saveReservation 안쪽만 바꾸면 됩니다.
// 설정이 없으면 저장에 실패한 것으로 처리해, 신청자에게 전화 문의 안내가 나갑니다
// (지금처럼 신청이 조용히 사라지는 일을 막기 위함).

export type ReservationInput = {
  name: string;
  phone: string;
  department: string;
  interests: string[];
  method: string;
  date: string;
  timeSlot: string;
  visitType: string;
  source: string;
  message: string;
  marketing: boolean;
};

export type StoredReservation = ReservationInput & {
  receipt: string;
  status: "신규";
  createdAt: string;
};

export class StorageNotConfiguredError extends Error {}

export function makeReceipt(now = new Date()) {
  const kst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const ymd = kst.toISOString().slice(2, 10).replace(/-/g, "");
  const rand = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, "0");
  return `S${ymd}-${rand}`;
}

export async function saveReservation(input: ReservationInput): Promise<StoredReservation> {
  const record: StoredReservation = {
    ...input,
    receipt: makeReceipt(),
    status: "신규",
    createdAt: new Date().toISOString(),
  };

  const url = process.env.RESERVATION_WEBHOOK_URL;
  if (!url) throw new StorageNotConfiguredError("RESERVATION_WEBHOOK_URL is not set");

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.RESERVATION_WEBHOOK_SECRET
        ? { Authorization: `Bearer ${process.env.RESERVATION_WEBHOOK_SECRET}` }
        : {}),
    },
    body: JSON.stringify(record),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`reservation webhook failed: ${res.status}`);
  return record;
}
