"use client";

import { useEffect, useState } from "react";

export default function TypingText({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    const complete = !deleting && text === current;
    const emptied = deleting && text === "";

    let delay = deleting ? 55 : 110;
    if (complete) delay = 1400;
    if (emptied) delay = 300;

    const timeout = setTimeout(() => {
      if (complete) {
        setDeleting(true);
        return;
      }
      if (emptied) {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
        return;
      }
      setText((prev) =>
        deleting
          ? current.slice(0, prev.length - 1)
          : current.slice(0, prev.length + 1),
      );
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, deleting, index, words]);

  return (
    <span className="gradient-text">
      {text}
      <span className="ml-0.5 inline-block h-[1em] w-[3px] translate-y-[2px] animate-pulse bg-accent align-middle" />
    </span>
  );
}
