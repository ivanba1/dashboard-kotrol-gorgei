import { useEffect, useState } from 'react';

export default function useStoredState(key, initial) {
  const [value, setValue] = useState(() => localStorage.getItem(key) ?? initial);
  useEffect(() => { localStorage.setItem(key, value); }, [key, value]);
  return [value, setValue];
}
