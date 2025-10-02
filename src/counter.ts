import { createEvent, createStore } from "effector";

export const $counter = createStore(0);

export const incremented = createEvent();
export const decremented = createEvent();

$counter.on(incremented, (counter) => counter + 1);
$counter.on(decremented, (counter) => counter - 1);
