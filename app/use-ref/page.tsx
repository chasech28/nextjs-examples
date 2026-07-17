import Link from "next/link";
import { UseRefDemo } from "./use-ref-demo";

export default function UseRefExamplePage() {
  return (
    <div className="flex min-h-full flex-1 bg-zinc-100 px-6 py-10 font-sans text-zinc-950 dark:bg-black dark:text-zinc-50 sm:px-10">
      <main className="mx-auto grid w-full max-w-4xl gap-8">
        <section className="grid gap-5">
          <Link
            href="/"
            className="text-sm font-semibold text-amber-700 dark:text-amber-300"
          >
            返回示例索引
          </Link>
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
            React hook example
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-zinc-950 dark:text-zinc-50">
            useRef 访问 DOM 与保存可变值
          </h1>
          <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
            这个示例展示了如何用 useRef 聚焦输入框、滚动到预览区域，并保存不需要触发渲染的上一次值。
          </p>
        </section>

        <UseRefDemo />
      </main>
    </div>
  );
}
