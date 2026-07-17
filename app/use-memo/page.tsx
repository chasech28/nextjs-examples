import Link from "next/link";
import { UseMemoDemo } from "./use-memo-demo";

export default function UseMemoExamplePage() {
  return (
    <div className="flex min-h-full flex-1 bg-zinc-100 px-6 py-10 font-sans text-zinc-950 dark:bg-black dark:text-zinc-50 sm:px-10">
      <main className="mx-auto grid w-full max-w-4xl gap-8">
        <section className="grid gap-5">
          <Link
            href="/"
            className="text-sm font-semibold text-violet-700 dark:text-violet-300"
          >
            返回示例索引
          </Link>
          <p className="text-sm font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
            React hook example
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-zinc-950 dark:text-zinc-50">
            useMemo 缓存派生数据
          </h1>
          <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
            这个示例展示了如何用 useMemo 缓存筛选、排序和汇总结果，避免无关状态更新时重复计算。
          </p>
        </section>

        <UseMemoDemo />
      </main>
    </div>
  );
}
