"use client";

import { useRef, useState } from "react";

export function UseRefDemo() {
  const [note, setNote] = useState("");
  const [savedNote, setSavedNote] = useState("");
  const [previousNoteLabel, setPreviousNoteLabel] = useState("");
  const [saveCountLabel, setSaveCountLabel] = useState(0);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const previousNoteRef = useRef("");
  const saveCountRef = useRef(0);

  function focusInput() {
    inputRef.current?.focus();
  }

  function scrollToPreview() {
    previewRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  function saveNote() {
    previousNoteRef.current = savedNote;
    saveCountRef.current += 1;
    setPreviousNoteLabel(previousNoteRef.current);
    setSaveCountLabel(saveCountRef.current);
    setSavedNote(note.trim() || "空白笔记");
  }

  return (
    <section className="grid gap-5 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm shadow-zinc-200/70 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
          useRef example
        </p>
        <h2 className="mt-2 text-xl font-semibold text-zinc-950 dark:text-zinc-50">
          笔记编辑器
        </h2>
        <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
          用 ref 操作输入框焦点和预览位置，同时保存不会触发重新渲染的可变值。
        </p>
      </div>

      <label className="grid gap-2 text-sm font-medium text-zinc-800 dark:text-zinc-200">
        笔记内容
        <textarea
          ref={inputRef}
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="写一点需要保存的内容"
          rows={5}
          className="resize-none rounded-md border border-zinc-300 bg-white px-3 py-3 text-base font-normal leading-6 text-zinc-950 outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-700/15 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-amber-300"
        />
      </label>

      <div className="grid gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={focusInput}
          className="h-11 rounded-md border border-zinc-300 bg-zinc-50 px-4 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800"
        >
          聚焦输入框
        </button>
        <button
          type="button"
          onClick={saveNote}
          className="h-11 rounded-md bg-amber-700 px-4 text-sm font-semibold text-white transition hover:bg-amber-800 dark:bg-amber-400 dark:text-zinc-950 dark:hover:bg-amber-300"
        >
          保存笔记
        </button>
        <button
          type="button"
          onClick={scrollToPreview}
          className="h-11 rounded-md border border-zinc-300 bg-zinc-50 px-4 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800"
        >
          滚到预览
        </button>
      </div>

      <div
        ref={previewRef}
        className="grid gap-4 rounded-md border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/40"
      >
        <div>
          <p className="text-sm font-medium text-amber-800 dark:text-amber-200">
            当前保存内容
          </p>
          <p className="mt-2 min-h-6 text-base font-semibold text-zinc-950 dark:text-zinc-50">
            {savedNote || "尚未保存"}
          </p>
        </div>

        <div className="grid gap-3 text-sm sm:grid-cols-2">
          <div className="rounded-md border border-amber-200 bg-white p-3 dark:border-amber-900 dark:bg-zinc-950">
            <p className="text-zinc-600 dark:text-zinc-400">上一次保存</p>
            <p className="mt-1 font-semibold text-zinc-950 dark:text-zinc-50">
              {previousNoteLabel || "暂无"}
            </p>
          </div>
          <div className="rounded-md border border-amber-200 bg-white p-3 dark:border-amber-900 dark:bg-zinc-950">
            <p className="text-zinc-600 dark:text-zinc-400">保存次数 ref</p>
            <p className="mt-1 font-semibold text-zinc-950 dark:text-zinc-50">
              {saveCountLabel}
            </p>
          </div>
        </div>
      </div>

      <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        `inputRef` 和 `previewRef` 指向 DOM 节点；`previousNoteRef` 与
        `saveCountRef` 保存跨渲染的可变值，但修改它们本身不会触发渲染。
      </p>
    </section>
  );
}
