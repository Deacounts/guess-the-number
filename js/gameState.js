import { generateRandom } from "./utils.js";

export function createGameState() {
  return {
    secret: generateRandom(),
    attempts: 0,
    over: false,
  };
}
