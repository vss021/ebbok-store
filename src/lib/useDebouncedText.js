import { useEffect, useRef, useState } from 'react';

/**
 * Text that follows `committed` (a URL parameter) and reports edits after a pause.
 * When the URL changes by other means, such as the back button, the text follows it.
 */
export function useDebouncedText(committed, onCommit, delay = 300) {
  const [text, setText] = useState(committed);
  const [seen, setSeen] = useState(committed);
  const commit = useRef(onCommit);

  if (seen !== committed) {
    setSeen(committed);
    if (text.trim() !== committed) setText(committed);
  }

  useEffect(() => {
    commit.current = onCommit;
  });

  useEffect(() => {
    if (text.trim() === committed) return undefined;
    const timer = setTimeout(() => commit.current(text.trim()), delay);
    return () => clearTimeout(timer);
  }, [text, committed, delay]);

  return [text, setText];
}
