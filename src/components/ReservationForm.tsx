"use client";

import { FormEvent, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle, PhoneCall } from "@phosphor-icons/react/dist/ssr";
import { clinic } from "@/lib/clinic-data";
import { interestOptions } from "@/lib/menu";

type FormState = {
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
  agree: boolean;
  over14: boolean;
  marketing: boolean;
  website: string; // 자동 입력 차단용 함정 칸 (사람에게는 보이지 않음)
};

const MESSAGE_MAX = 500;

const initialState: FormState = {
  name: "",
  phone: "",
  department: "성형외과",
  interests: [],
  method: "전화 상담",
  date: "",
  timeSlot: "",
  visitType: "",
  source: "",
  message: "",
  agree: false,
  over14: false,
  marketing: false,
  website: "",
};

const inputClass =
  "mt-2 w-full rounded-xl border border-border bg-white/70 px-4 py-3 text-base text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 sm:text-sm";

function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  if (d.startsWith("02")) {
    if (d.length <= 2) return d;
    if (d.length <= 5) return `${d.slice(0, 2)}-${d.slice(2)}`;
    if (d.length <= 9) return `${d.slice(0, 2)}-${d.slice(2, 5)}-${d.slice(5)}`;
    return `${d.slice(0, 2)}-${d.slice(2, 6)}-${d.slice(6, 10)}`;
  }
  if (d.length <= 3) return d;
  if (d.length <= 6) return `${d.slice(0, 3)}-${d.slice(3)}`;
  if (d.length <= 10) return `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`;
  return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
}

function todayString() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function isSunday(date: string) {
  return date ? new Date(`${date}T00:00:00`).getDay() === 0 : false;
}

function timeSlotsFor(date: string) {
  const saturday = date ? new Date(`${date}T00:00:00`).getDay() === 6 : false;
  return saturday
    ? ["오전 (10–13시)", "오후 (14–15시)"]
    : ["오전 (10–13시)", "오후 (14–19시)"];
}

export default function ReservationForm() {
  const searchParams = useSearchParams();
  const preset = searchParams.get("treatment")?.slice(0, 60) ?? "";
  const allOptions = interestOptions.flatMap((g) => g.options);
  const presetIsExtra = preset !== "" && !allOptions.includes(preset);

  const [form, setForm] = useState<FormState>(() => ({
    ...initialState,
    interests: preset ? [preset] : [],
  }));
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ status: "ok"; receipt: string } | { status: "fail" } | null>(null);

  function validate(values: FormState) {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!values.name.trim()) next.name = "이름을 입력해주세요.";
    if (!/^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(values.phone.trim())) {
      next.phone = "연락 가능한 전화번호를 정확히 입력해주세요.";
    }
    if (isSunday(values.date)) next.date = "일요일·공휴일은 휴진입니다. 다른 날짜를 골라주세요.";
    if (values.message.length > MESSAGE_MAX) next.message = `${MESSAGE_MAX}자 이내로 적어주세요.`;
    if (!values.over14) next.over14 = "만 14세 미만은 보호자와 함께 전화로 상담을 신청해주세요.";
    if (!values.agree) next.agree = "개인정보 수집·이용에 동의해주세요.";
    return next;
  }

  function toggleInterest(option: string) {
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(option)
        ? f.interests.filter((o) => o !== option)
        : [...f.interests, option],
    }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = validate(form);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0];
      document.getElementById(`field-${firstKey}`)?.focus();
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json().catch(() => ({}))) as { receipt?: string };
      setResult(res.ok && data.receipt ? { status: "ok", receipt: data.receipt } : { status: "fail" });
    } catch {
      setResult({ status: "fail" });
    } finally {
      setSubmitting(false);
    }
  }

  if (result?.status === "ok") {
    return (
      <div className="glass-strong flex flex-col items-center gap-4 rounded-3xl p-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle size={28} weight="fill" aria-hidden />
        </div>
        <div>
          <p className="text-lg font-medium text-foreground">상담 신청이 접수되었습니다</p>
          <p className="mt-2 text-sm text-muted-foreground">접수번호 {result.receipt}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            영업일 기준 1일 이내에 입력하신 연락처로 연락드립니다. 급하신 경우 {clinic.phone}로 전화해주세요.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(initialState);
            setResult(null);
          }}
          className="mt-2 rounded-full border border-border bg-white/60 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-white/90"
        >
          새 상담 신청하기
        </button>
      </div>
    );
  }

  const slots = timeSlotsFor(form.date);

  return (
    <form onSubmit={handleSubmit} noValidate className="glass-strong relative rounded-3xl p-6 sm:p-8">
      {result?.status === "fail" && (
        <div role="alert" className="mb-6 flex items-start gap-3 rounded-2xl border border-destructive/40 bg-white/80 p-4">
          <PhoneCall size={22} className="mt-0.5 shrink-0 text-destructive" aria-hidden />
          <div className="text-sm">
            <p className="font-medium text-foreground">지금은 온라인 접수가 되지 않았습니다. 전화로 문의해주세요.</p>
            <a href={clinic.phoneHref} className="mt-1 inline-block text-lg font-medium text-primary">
              {clinic.phone}
            </a>
          </div>
        </div>
      )}

      {/* 자동 입력 프로그램 차단용 칸 — 화면에 보이지 않습니다 */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="field-website">홈페이지</label>
        <input
          id="field-website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="field-name" className="block text-sm font-medium text-foreground">
            이름 <span className="text-destructive">*</span>
          </label>
          <input
            id="field-name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
            className={inputClass}
          />
          {errors.name && (
            <p id="error-name" role="alert" className="mt-1.5 text-xs text-destructive">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="field-phone" className="block text-sm font-medium text-foreground">
            연락처 <span className="text-destructive">*</span>
          </label>
          <input
            id="field-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="010-0000-0000"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: formatPhone(e.target.value) })}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "error-phone" : "hint-phone"}
            className={inputClass}
          />
          {errors.phone ? (
            <p id="error-phone" role="alert" className="mt-1.5 text-xs text-destructive">
              {errors.phone}
            </p>
          ) : (
            <p id="hint-phone" className="mt-1.5 text-xs text-muted-foreground">
              상담 안내를 받을 번호를 입력해주세요.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="field-department" className="block text-sm font-medium text-foreground">
            상담 분야 <span className="text-destructive">*</span>
          </label>
          <select
            id="field-department"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
            className={inputClass}
          >
            <option>성형외과</option>
            <option>피부과</option>
            <option>쁘띠성형</option>
            <option>함께 상담</option>
          </select>
        </div>

        <div>
          <label htmlFor="field-method" className="block text-sm font-medium text-foreground">
            상담 방식 <span className="text-destructive">*</span>
          </label>
          <select
            id="field-method"
            value={form.method}
            onChange={(e) => setForm({ ...form, method: e.target.value })}
            className={inputClass}
          >
            <option>전화 상담</option>
            <option>방문 상담</option>
          </select>
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-medium text-foreground">관심 시술 (선택, 여러 개 가능)</legend>
          <div className="mt-3 flex flex-col gap-4">
            {presetIsExtra && (
              <div className="flex flex-wrap gap-2">
                <InterestChip
                  label={preset}
                  checked={form.interests.includes(preset)}
                  onToggle={() => toggleInterest(preset)}
                />
              </div>
            )}
            {interestOptions.map((group) => (
              <div key={group.department}>
                <p className="text-xs font-medium text-muted-foreground">{group.department}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {group.options.map((option) => (
                    <InterestChip
                      key={`${group.department}-${option}`}
                      label={option}
                      checked={form.interests.includes(option)}
                      onToggle={() => toggleInterest(option)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="field-date" className="block text-sm font-medium text-foreground">
            희망 날짜 (선택)
          </label>
          <input
            id="field-date"
            type="date"
            min={todayString()}
            value={form.date}
            onChange={(e) => {
              const date = e.target.value;
              setForm({ ...form, date, timeSlot: "" });
              setErrors((prev) => ({ ...prev, date: isSunday(date) ? "일요일·공휴일은 휴진입니다. 다른 날짜를 골라주세요." : undefined }));
            }}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "error-date" : "hint-date"}
            className={inputClass}
          />
          {errors.date ? (
            <p id="error-date" role="alert" className="mt-1.5 text-xs text-destructive">
              {errors.date}
            </p>
          ) : (
            <p id="hint-date" className="mt-1.5 text-xs text-muted-foreground">
              일요일·공휴일 휴진 · 일정은 전화로 확정합니다.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="field-timeSlot" className="block text-sm font-medium text-foreground">
            희망 시간대 (선택)
          </label>
          <select
            id="field-timeSlot"
            value={form.timeSlot}
            onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
            className={inputClass}
          >
            <option value="">상관없음</option>
            {slots.map((slot) => (
              <option key={slot}>{slot}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="field-visitType" className="block text-sm font-medium text-foreground">
            방문 여부 (선택)
          </label>
          <select
            id="field-visitType"
            value={form.visitType}
            onChange={(e) => setForm({ ...form, visitType: e.target.value })}
            className={inputClass}
          >
            <option value="">선택 안 함</option>
            <option>처음 방문</option>
            <option>방문한 적 있음</option>
          </select>
        </div>

        <div>
          <label htmlFor="field-source" className="block text-sm font-medium text-foreground">
            알게 된 경로 (선택)
          </label>
          <select
            id="field-source"
            value={form.source}
            onChange={(e) => setForm({ ...form, source: e.target.value })}
            className={inputClass}
          >
            <option value="">선택 안 함</option>
            <option>네이버</option>
            <option>구글</option>
            <option>인스타그램</option>
            <option>지인 소개</option>
            <option>기타</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="field-message" className="block text-sm font-medium text-foreground">
            문의 내용 (선택)
          </label>
          <textarea
            id="field-message"
            rows={4}
            maxLength={MESSAGE_MAX}
            placeholder="궁금하신 점을 자유롭게 적어주세요."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            aria-describedby="hint-message"
            className={`${inputClass} resize-none`}
          />
          <p id="hint-message" className="mt-1.5 flex justify-between gap-4 text-xs text-muted-foreground">
            <span>병력·복용 중인 약은 방문 시 말씀해주세요.</span>
            <span>
              {form.message.length}/{MESSAGE_MAX}
            </span>
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 border-t border-border pt-5">
        <CheckField
          id="field-over14"
          checked={form.over14}
          onChange={(v) => setForm({ ...form, over14: v })}
          error={errors.over14}
          required
        >
          만 14세 이상입니다.
        </CheckField>

        <div>
          <CheckField
            id="field-agree"
            checked={form.agree}
            onChange={(v) => setForm({ ...form, agree: v })}
            error={errors.agree}
            required
          >
            상담 신청을 위한 개인정보 수집·이용에 동의합니다.
          </CheckField>
          <details className="ml-8 mt-2 text-xs leading-relaxed text-muted-foreground">
            <summary className="cursor-pointer text-primary">내용 보기</summary>
            <ul className="mt-2 space-y-1">
              <li>· 수집 목적: 상담 신청 접수, 상담 일정 안내 및 예약 확정 연락</li>
              <li>· 수집 항목: 이름, 연락처, 상담 분야, 상담 방식 (선택 항목: 관심 시술, 희망 일정, 방문 여부, 알게 된 경로, 문의 내용)</li>
              <li>· 보유 기간: 상담 종료 후 1년, 이후 지체 없이 파기</li>
              <li>· 동의를 거부하실 수 있으며, 이 경우 온라인 신청 대신 전화({clinic.phone})로 상담을 신청하실 수 있습니다.</li>
            </ul>
          </details>
        </div>

        <CheckField id="field-marketing" checked={form.marketing} onChange={(v) => setForm({ ...form, marketing: v })}>
          (선택) 이벤트·진료 소식 문자 수신에 동의합니다.
        </CheckField>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-on-primary transition-transform duration-150 hover:scale-[1.01] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "접수 중..." : "상담 신청하기"}
      </button>
    </form>
  );
}

function InterestChip({ label, checked, onToggle }: { label: string; checked: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onToggle}
      className={`rounded-full border px-3.5 py-2 text-sm transition-colors ${
        checked
          ? "border-primary bg-primary text-on-primary"
          : "border-border bg-white/70 text-foreground hover:border-primary/50"
      }`}
    >
      {label}
    </button>
  );
}

function CheckField({
  id,
  checked,
  onChange,
  error,
  required,
  children,
}: {
  id: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-start gap-3 text-sm text-foreground">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 h-5 w-5 shrink-0 rounded border-border accent-[var(--primary)]"
        />
        <span>
          {children} {required && <span className="text-destructive">*</span>}
        </span>
      </label>
      {error && (
        <p id={`${id}-error`} role="alert" className="ml-8 mt-1.5 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
