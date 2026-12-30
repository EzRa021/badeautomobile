import { test } from "node:test";
import assert from "node:assert/strict";
import { itemNumbers } from "./item-no";

test("keeps the PO's numbers, including a later start and gaps", () => {
  assert.deepEqual(itemNumbers([{ item_no: 40 }, { item_no: 50 }, { item_no: 80 }]), [40, 50, 80]);
});

test("a line added after PO lines continues from them", () => {
  assert.deepEqual(itemNumbers([{ item_no: 40 }, {}]), [40, 50]);
});

test("typed invoices still count from 10", () => {
  assert.deepEqual(itemNumbers([{ item_no: null }, {}]), [10, 20]);
});
