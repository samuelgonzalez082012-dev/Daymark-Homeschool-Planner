/* Pure per-subject study-day helpers shared by Daymark and the Node test suite. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.DaymarkStudyDays = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function normalize(days, fallback = [1, 2, 3, 4, 5]) {
    const valid = value => Number.isInteger(Number(value)) && Number(value) >= 0 && Number(value) <= 6;
    const clean = values => [...new Set((Array.isArray(values) ? values : []).filter(valid).map(Number))].sort((a, b) => a - b);
    const selected = clean(days);
    if (selected.length) return selected;
    const defaults = clean(fallback);
    return defaults.length ? defaults : [1, 2, 3, 4, 5];
  }

  function includes(days, day) {
    return normalize(days).includes(Number(day));
  }

  function count(startKey, endKey, days, holidays = []) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(startKey || '')) || !/^\d{4}-\d{2}-\d{2}$/.test(String(endKey || '')) || endKey < startKey) return 0;
    const selected = normalize(days);
    const offDates = new Set(Array.isArray(holidays) ? holidays : []);
    const [year, month, date] = startKey.split('-').map(Number);
    const cursor = new Date(Date.UTC(year, month - 1, date));
    let total = 0;
    while (cursor.toISOString().slice(0, 10) <= endKey) {
      const key = cursor.toISOString().slice(0, 10);
      if (selected.includes(cursor.getUTCDay()) && !offDates.has(key)) total++;
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
    return total;
  }

  return Object.freeze({ normalize, includes, count });
});
