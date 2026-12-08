const pending = new Map();

export function enqueue(key, payload) {
  pending.set(key, payload);
}

export function takeNext() {
  const next = pending.entries().next();
  if (next.done) return;
  const [key, payload] = next.value;
  pending.delete(key);
  return { key, payload };
}
