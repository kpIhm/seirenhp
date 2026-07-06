"use client";

import { FormEvent, useState } from "react";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";

type FormState = {
  name: string;
  phone: string;
  department: string;
  method: string;
  date: string;
  message: string;
  agree: boolean;
};

const initialState: FormState = {
  name: "",
  phone: "",
  department: "피부과 상담",
  method: "전화 상담",
  date: "",
  message: "",
  agree: false,
};

export default function ReservationForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function validate(values: FormState) {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!values.name.trim()) next.name = "이름을 입력해주세요.";
    if (!/^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(values.phone.trim())) {
      next.phone = "연락 가능한 전화번호를 정확히 입력해주세요.";
    }
    if (!values.agree) next.agree = "개인정보 수집·이용에 동의해주세요.";
    return next;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = validate(form);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0];
      document.getElementById(`field-${firstKey}`)?.focus();
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 900);
  }

  if (submitted) {
    return (
      <div className="glass-strong flex flex-col items-center gap-4 rounded-3xl p-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle size={28} weight="fill" aria-hidden />
        </div>
        <div>
          <p className="text-lg font-medium text-foreground">상담 신청이 접수되었습니다</p>
          <p className="mt-2 text-sm text-muted-foreground">
            영업일 기준 1일 이내에 입력하신 연락처로 순서대로 안내드립니다.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(initialState);
            setSubmitted(false);
          }}
          className="mt-2 rounded-full border border-border bg-white/60 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-white/90"
        >
          새 상담 신청하기
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="glass-strong rounded-3xl p-6 sm:p-8">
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
            onBlur={() => setErrors((prev) => ({ ...prev, ...validate(form) }))}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
            className="mt-2 w-full rounded-xl border border-border bg-white/70 px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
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
            inputMode="tel"
            autoComplete="tel"
            placeholder="010-0000-0000"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            onBlur={() => setErrors((prev) => ({ ...prev, ...validate(form) }))}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "error-phone" : "hint-phone"}
            className="mt-2 w-full rounded-xl border border-border bg-white/70 px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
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
            상담 분야
          </label>
          <select
            id="field-department"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
            className="mt-2 w-full rounded-xl border border-border bg-white/70 px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
          >
            <option>피부과 상담</option>
            <option>성형외과 상담</option>
            <option>피부과·성형외과 함께 상담</option>
          </select>
        </div>

        <div>
          <label htmlFor="field-method" className="block text-sm font-medium text-foreground">
            희망 상담 방식
          </label>
          <select
            id="field-method"
            value={form.method}
            onChange={(e) => setForm({ ...form, method: e.target.value })}
            className="mt-2 w-full rounded-xl border border-border bg-white/70 px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
          >
            <option>전화 상담</option>
            <option>방문 상담</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="field-date" className="block text-sm font-medium text-foreground">
            희망 날짜 (선택)
          </label>
          <input
            id="field-date"
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="mt-2 w-full rounded-xl border border-border bg-white/70 px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 sm:w-60"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="field-message" className="block text-sm font-medium text-foreground">
            문의 내용 (선택)
          </label>
          <textarea
            id="field-message"
            rows={4}
            placeholder="궁금하신 시술: 눈성형, 레이저 리프팅 등을 자유롭게 적어주세요."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="mt-2 w-full resize-none rounded-xl border border-border bg-white/70 px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      <div className="mt-6 border-t border-border pt-5">
        <label htmlFor="field-agree" className="flex items-start gap-3 text-sm text-foreground">
          <input
            id="field-agree"
            type="checkbox"
            checked={form.agree}
            onChange={(e) => setForm({ ...form, agree: e.target.checked })}
            aria-invalid={Boolean(errors.agree)}
            aria-describedby={errors.agree ? "error-agree" : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-border text-primary focus:ring-primary/30"
          />
          <span>
            상담 신청을 위한 개인정보 수집·이용에 동의합니다. <span className="text-destructive">*</span>
          </span>
        </label>
        {errors.agree && (
          <p id="error-agree" role="alert" className="mt-1.5 text-xs text-destructive">
            {errors.agree}
          </p>
        )}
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
