// node src/lib/landing.test.mjs : toda tecla aceita tem um botao na tela, e vice-versa
import assert from "node:assert";
import { GAME_KEYS } from "./gameKey.mjs";
import { SPOTS } from "./landing.mjs";

assert.deepEqual(Object.keys(SPOTS).sort(), [...GAME_KEYS, "mouse"].sort());
console.log("toques: ok");
