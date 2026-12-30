/**
 * Printed item numbers. A stored number (from the customer's PO) is used as is;
 * a line without one continues 10 after the line above, starting at 10.
 */
export function itemNumbers(items: { item_no?: number | null }[]): number[] {
  let previous = 0;
  return items.map((it) => (previous = it.item_no ?? previous + 10));
}
