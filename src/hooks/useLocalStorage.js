import { useEffect, useState } from "react";

// Works like useState, but the value is also saved in the browser's Local Storage.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved === null ? initialValue : JSON.parse(saved);
    } catch {
      // Storage may be blocked or the saved text may be damaged.
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore errors, the app still works without saving.
    }
  }, [key, value]);

  return [value, setValue];
}
