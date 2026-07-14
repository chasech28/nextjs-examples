import Link from "next/link";
import { ZodSignupForm } from "./zod-signup-form";

export default function ZodExamplePage() {
  return (
    <div className="flex min-h-full flex-1 bg-zinc-100 px-6 py-10 font-sans text-zinc-950 dark:bg-black dark:text-zinc-50 sm:px-10">
      <main className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <section className="grid gap-5 pt-2">
          <Link
            href="/"
            className="text-sm font-semibold text-emerald-700 dark:text-emerald-400"
          >
            返回示例索引
          </Link>
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Zod dependency example
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-zinc-950 dark:text-zinc-50">
            使用 Zod 校验 Server Action 表单数据
          </h1>
          <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
            这个示例展示了如何把第三方依赖库 Zod 接入 App Router：从
            FormData 读取未信任输入，在服务端解析成类型安全的数据，并把字段级错误返回给客户端。
          </p>
          <div className="rounded-lg border border-zinc-200 bg-white p-5 text-sm leading-6 text-zinc-700 shadow-sm shadow-zinc-200/70 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:shadow-none">
            <p className="font-semibold text-zinc-950 dark:text-zinc-50">
              示例覆盖
            </p>
            <ul className="mt-3 grid gap-2">
              <li>z.object 定义统一 schema</li>
              <li>z.coerce.number 将表单字符串转为数字</li>
              <li>safeParse 返回错误，不抛异常</li>
              <li>useActionState 显示 Server Action 结果</li>
            </ul>
          </div>
        </section>

        <ZodSignupForm />
      </main>
    </div>
  );
}
