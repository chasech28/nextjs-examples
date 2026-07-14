"use client";

import { useActionState } from "react";
import {
  initialSignupFormState,
  validateSignup,
  type SignupFormState,
} from "./actions";

const planLabels: Record<NonNullable<SignupFormState["data"]>["plan"], string> =
  {
    starter: "Starter",
    growth: "Growth",
    enterprise: "Enterprise",
  };

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) {
    return null;
  }

  return (
    <p className="mt-2 text-sm font-medium text-red-700" role="alert">
      {errors[0]}
    </p>
  );
}

export function ZodSignupForm() {
  const [state, formAction, pending] = useActionState(
    validateSignup,
    initialSignupFormState,
  );

  return (
    <form
      action={formAction}
      className="grid w-full gap-5 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm shadow-zinc-200/70 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none"
    >
      <div className="grid gap-1">
        <h2 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50">
          Zod 表单校验
        </h2>
        <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          输入会提交到 Server Action，再由 Zod 解析、校验并返回字段错误。
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-zinc-800 dark:text-zinc-200">
          姓名
          <input
            name="name"
            defaultValue={state.fields?.name}
            placeholder="Ada Lovelace"
            className="h-11 rounded-md border border-zinc-300 bg-white px-3 text-base font-normal text-zinc-950 outline-none transition focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-200"
          />
          <FieldError errors={state.errors?.name} />
        </label>

        <label className="grid gap-2 text-sm font-medium text-zinc-800 dark:text-zinc-200">
          邮箱
          <input
            name="email"
            defaultValue={state.fields?.email}
            placeholder="ada@example.com"
            className="h-11 rounded-md border border-zinc-300 bg-white px-3 text-base font-normal text-zinc-950 outline-none transition focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-200"
          />
          <FieldError errors={state.errors?.email} />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-zinc-800 dark:text-zinc-200">
          席位数量
          <input
            name="seats"
            defaultValue={state.fields?.seats ?? "3"}
            inputMode="numeric"
            className="h-11 rounded-md border border-zinc-300 bg-white px-3 text-base font-normal text-zinc-950 outline-none transition focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-200"
          />
          <FieldError errors={state.errors?.seats} />
        </label>

        <label className="grid gap-2 text-sm font-medium text-zinc-800 dark:text-zinc-200">
          套餐
          <select
            name="plan"
            defaultValue={state.fields?.plan ?? "growth"}
            className="h-11 rounded-md border border-zinc-300 bg-white px-3 text-base font-normal text-zinc-950 outline-none transition focus:border-zinc-950 focus:ring-2 focus:ring-zinc-950/10 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-200"
          >
            <option value="starter">Starter</option>
            <option value="growth">Growth</option>
            <option value="enterprise">Enterprise</option>
          </select>
          <FieldError errors={state.errors?.plan} />
        </label>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="h-11 rounded-md bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
      >
        {pending ? "校验中..." : "提交并校验"}
      </button>

      <div
        aria-live="polite"
        className={`rounded-md border p-4 text-sm ${
          state.status === "error"
            ? "border-red-200 bg-red-50 text-red-800 dark:border-red-900/70 dark:bg-red-950/40 dark:text-red-200"
            : state.status === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-200"
              : "border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
        }`}
      >
        <p className="font-medium">{state.message}</p>
        {state.data ? (
          <dl className="mt-3 grid gap-2 sm:grid-cols-3">
            <div>
              <dt className="text-xs uppercase text-emerald-700/80 dark:text-emerald-300/80">
                邮箱
              </dt>
              <dd>{state.data.email}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-emerald-700/80 dark:text-emerald-300/80">
                席位
              </dt>
              <dd>{state.data.seats}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-emerald-700/80 dark:text-emerald-300/80">
                套餐
              </dt>
              <dd>{planLabels[state.data.plan]}</dd>
            </div>
          </dl>
        ) : null}
      </div>
    </form>
  );
}
