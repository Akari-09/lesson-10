// "2026-12-09T05:00:00+09:00" → "12月9日"
export function formatDate(text) {
  const month = Number(text.slice(5, 7));
  const day = Number(text.slice(8, 10));
  return `${month}月${day}日`;
}

// "2026-12-09T05:00:00+09:00" → "12月9日 5時"
export function formatDateTime(text) {
  const hour = Number(text.slice(11, 13));
  return `${formatDate(text)} ${hour}時`;
}
