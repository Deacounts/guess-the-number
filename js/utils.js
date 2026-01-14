export const MIN = 1;
export const MAX = 100;

export function generateRandom() {
  return Math.floor(Math.random() * MAX) + MIN;
}
