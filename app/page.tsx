import Link from "next/link";

const examples = [
  {
    href: "/zod",
    title: "Zod 表单校验",
    description: "使用 Server Action 和 Zod 校验 FormData，并返回字段级错误。",
  },
  {
    href: "/use-effect",
    title: "useEffect 浏览器状态",
    description: "在客户端组件中读取浏览器 API、注册监听，并清理副作用。",
  },
  {
    href: "/use-memo",
    title: "useMemo 派生数据",
    description: "缓存筛选、排序和汇总结果，避免无关状态更新时重复计算。",
  },
  {
    href: "/use-ref",
    title: "useRef DOM 与可变值",
    description: "访问 DOM 节点，并保存跨渲染但不触发渲染的可变数据。",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 bg-zinc-100 px-6 py-10 font-sans text-zinc-950 dark:bg-black dark:text-zinc-50 sm:px-10">
      <main className="mx-auto grid w-full max-w-5xl gap-8">
        <section className="grid gap-5">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Next.js 16 examples
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-zinc-950 dark:text-zinc-50">
            示例索引
          </h1>
          <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
            每个示例都放在独立的 App Router 文件夹中，方便查看路由、组件和相关逻辑。
          </p>
        </section>

        <div className="grid gap-4 sm:grid-cols-2">
          {examples.map((example) => (
            <Link
              key={example.href}
              href={example.href}
              className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm shadow-zinc-200/70 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none dark:hover:border-zinc-600"
            >
              <h2 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                {example.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {example.description}
              </p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
