import { NextResponse } from "next/server";
import { makeReceipt, saveReservation, StorageNotConfiguredError } from "@/lib/reservation-store";

const DEPARTMENTS = ["성형외과", "피부과", "쁘띠성형", "함께 상담"];
const METHODS = ["전화 상담", "방문 상담"];

// 같은 기기(IP)에서 짧은 시간 반복 신청 제한: 10분에 3건.
// 서버가 여러 대로 나뉘는 환경에서는 저장소 기반 제한으로 바꿔야 합니다.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 3;
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > LIMIT;
}

function str(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  // 함정 칸이 채워졌다면 자동 입력 프로그램: 저장하지 않고 정상 응답만 돌려줍니다.
  if (str(body.website, 200)) {
    return NextResponse.json({ receipt: makeReceipt() });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "too_many_requests" }, { status: 429 });
  }

  const name = str(body.name, 40);
  const phone = str(body.phone, 20);
  const department = str(body.department, 20);
  const method = str(body.method, 20);
  const message = str(body.message, 500);
  const date = str(body.date, 10);

  const invalid =
    !name ||
    !/^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(phone) ||
    !DEPARTMENTS.includes(department) ||
    !METHODS.includes(method) ||
    (date !== "" && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || new Date(`${date}T00:00:00`).getDay() === 0)) ||
    body.agree !== true ||
    body.over14 !== true;
  if (invalid) {
    return NextResponse.json({ error: "invalid" }, { status: 422 });
  }

  try {
    const saved = await saveReservation({
      name,
      phone,
      department,
      method,
      message,
      date,
      interests: Array.isArray(body.interests) ? body.interests.map((i) => str(i, 60)).filter(Boolean).slice(0, 20) : [],
      timeSlot: str(body.timeSlot, 20),
      visitType: str(body.visitType, 20),
      source: str(body.source, 20),
      marketing: body.marketing === true,
    });
    return NextResponse.json({ receipt: saved.receipt });
  } catch (err) {
    const notConfigured = err instanceof StorageNotConfiguredError;
    console.error("[reservations] save failed", notConfigured ? "storage not configured" : err);
    return NextResponse.json({ error: notConfigured ? "not_configured" : "save_failed" }, { status: 503 });
  }
}
