"use client";

import { useEffect, useState } from "react";

type ConnectionState = "checking" | "online" | "offline";

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);
}

export function UseEffectDemo() {
  const [mountedAt, setMountedAt] = useState("");
  const [currentTime, setCurrentTime] = useState("");
  const [connection, setConnection] = useState<ConnectionState>("checking");

  useEffect(() => {
    const updateConnection = () => {
      setConnection(navigator.onLine ? "online" : "offline");
    };

    const syncBrowserState = () => {
      const now = formatTime(new Date());

      setMountedAt(now);
      setCurrentTime(now);
      updateConnection();
    };

    const frameId = window.requestAnimationFrame(syncBrowserState);

    const timerId = window.setInterval(() => {
      setCurrentTime(formatTime(new Date()));
    }, 1000);

    window.addEventListener("online", updateConnection);
    window.addEventListener("offline", updateConnection);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearInterval(timerId);
      window.removeEventListener("online", updateConnection);
      window.removeEventListener("offline", updateConnection);
    };
  }, []);

  return (
    <section className="grid gap-4 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm shadow-zinc-200/70 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-300">
          useEffect example
        </p>
        <h2 className="mt-2 text-xl font-semibold text-zinc-950 dark:text-zinc-50">
          浏览器状态面板
        </h2>
      </div>

      <dl className="grid gap-3 text-sm sm:grid-cols-3">
        <div className="rounded-md border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <dt className="font-medium text-zinc-600 dark:text-zinc-400">
            挂载时间
          </dt>
          <dd className="mt-2 text-lg font-semibold text-zinc-950 dark:text-zinc-50">
            {mountedAt || "--:--:--"}
          </dd>
        </div>
        <div className="rounded-md border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <dt className="font-medium text-zinc-600 dark:text-zinc-400">
            当前时间
          </dt>
          <dd className="mt-2 text-lg font-semibold text-zinc-950 dark:text-zinc-50">
            {currentTime || "--:--:--"}
          </dd>
        </div>
        <div className="rounded-md border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <dt className="font-medium text-zinc-600 dark:text-zinc-400">
            网络状态
          </dt>
          <dd className="mt-2 text-lg font-semibold text-zinc-950 dark:text-zinc-50">
            {connection === "checking"
              ? "检测中"
              : connection === "online"
                ? "在线"
                : "离线"}
          </dd>
        </div>
      </dl>

      <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        组件挂载后读取浏览器 API，注册网络事件监听，并在卸载时清理定时器和事件监听。
      </p>
    </section>
  );
}
