"use client";

import { useMemo, useState } from "react";

type ProductCategory = "analytics" | "commerce" | "platform";

type Product = {
  id: number;
  name: string;
  category: ProductCategory;
  price: number;
};

const products: Product[] = [
  { id: 1, name: "Edge Dashboard", category: "analytics", price: 12800 },
  { id: 2, name: "Realtime Search", category: "commerce", price: 18600 },
  { id: 3, name: "Auth Portal", category: "platform", price: 9600 },
  { id: 4, name: "Usage Insights", category: "analytics", price: 15400 },
  { id: 5, name: "Checkout Flow", category: "commerce", price: 21200 },
  { id: 6, name: "Team Console", category: "platform", price: 11800 },
];

const categoryLabels = {
  all: "全部",
  analytics: "数据分析",
  commerce: "电商",
  platform: "平台",
} as const;

type Category = keyof typeof categoryLabels;

function formatCurrency(value: number) {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 0,
  }).format(value);
}

export function UseMemoDemo() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("all");
  const [descending, setDescending] = useState(true);
  const [renderCount, setRenderCount] = useState(0);

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products
      .filter((product) => {
        const matchesCategory =
          category === "all" || product.category === category;
        const matchesQuery = product.name.toLowerCase().includes(normalizedQuery);

        return matchesCategory && matchesQuery;
      })
      .sort((left, right) =>
        descending ? right.price - left.price : left.price - right.price,
      );
  }, [category, descending, query]);

  const summary = useMemo(() => {
    const total = visibleProducts.reduce(
      (currentTotal, product) => currentTotal + product.price,
      0,
    );
    const average = visibleProducts.length ? total / visibleProducts.length : 0;

    return {
      average,
      count: visibleProducts.length,
      total,
    };
  }, [visibleProducts]);

  return (
    <section className="grid gap-5 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm shadow-zinc-200/70 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
          useMemo example
        </p>
        <h2 className="mt-2 text-xl font-semibold text-zinc-950 dark:text-zinc-50">
          产品报价筛选器
        </h2>
        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          列表和汇总是由输入派生出来的数据；只有搜索、分类或排序改变时才重新计算。
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-[1fr_160px_140px]">
        <label className="grid gap-2 text-sm font-medium text-zinc-800 dark:text-zinc-200">
          搜索
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products"
            className="h-11 rounded-md border border-zinc-300 bg-white px-3 text-base font-normal text-zinc-950 outline-none transition focus:border-violet-700 focus:ring-2 focus:ring-violet-700/15 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-violet-300"
          />
        </label>

        <label className="grid gap-2 text-sm font-medium text-zinc-800 dark:text-zinc-200">
          分类
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value as Category)}
            className="h-11 rounded-md border border-zinc-300 bg-white px-3 text-base font-normal text-zinc-950 outline-none transition focus:border-violet-700 focus:ring-2 focus:ring-violet-700/15 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-violet-300"
          >
            {Object.entries(categoryLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm font-medium text-zinc-800 dark:text-zinc-200">
          排序
          <button
            type="button"
            onClick={() => setDescending((current) => !current)}
            className="h-11 rounded-md border border-zinc-300 bg-zinc-50 px-3 text-base font-semibold text-zinc-950 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800"
          >
            {descending ? "价格降序" : "价格升序"}
          </button>
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-md border border-violet-200 bg-violet-50 p-4 dark:border-violet-900 dark:bg-violet-950/40">
          <p className="text-sm text-violet-700 dark:text-violet-300">数量</p>
          <p className="mt-2 text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
            {summary.count}
          </p>
        </div>
        <div className="rounded-md border border-violet-200 bg-violet-50 p-4 dark:border-violet-900 dark:bg-violet-950/40">
          <p className="text-sm text-violet-700 dark:text-violet-300">总价</p>
          <p className="mt-2 text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
            {formatCurrency(summary.total)}
          </p>
        </div>
        <div className="rounded-md border border-violet-200 bg-violet-50 p-4 dark:border-violet-900 dark:bg-violet-950/40">
          <p className="text-sm text-violet-700 dark:text-violet-300">均价</p>
          <p className="mt-2 text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
            {formatCurrency(summary.average)}
          </p>
        </div>
      </div>

      <ul className="grid gap-3">
        {visibleProducts.map((product) => (
          <li
            key={product.id}
            className="flex items-center justify-between gap-4 rounded-md border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div>
              <p className="font-semibold text-zinc-950 dark:text-zinc-50">
                {product.name}
              </p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {categoryLabels[product.category]}
              </p>
            </div>
            <p className="font-semibold text-zinc-950 dark:text-zinc-50">
              {formatCurrency(product.price)}
            </p>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => setRenderCount((current) => current + 1)}
        className="h-11 rounded-md border border-zinc-300 bg-white px-4 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
      >
        触发无关状态更新：{renderCount}
      </button>
    </section>
  );
}
