import Link from "next/link";
import { UseEffectDemo } from "./use-effect-demo";

export default function UseEffectExamplePage() {
  return (
    <div className="flex min-h-full flex-1 bg-zinc-100 px-6 py-10 font-sans text-zinc-950 dark:bg-black dark:text-zinc-50 sm:px-10">
      <main className="mx-auto grid w-full max-w-4xl gap-8">
        <section className="grid gap-5">
          <Link
            href="/"
            className="text-sm font-semibold text-sky-700 dark:text-sky-300"
          >
            返回示例索引
          </Link>
          <p className="text-sm font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-300">
            React hook example
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-zinc-950 dark:text-zinc-50">
            useEffect 读取浏览器状态
          </h1>
          <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
            这个示例展示了客户端组件如何在挂载后使用浏览器 API、注册事件监听，并在卸载时清理副作用。
          </p>
        </section>

        <UseEffectDemo />
      </main>
    </div>
  );
}
