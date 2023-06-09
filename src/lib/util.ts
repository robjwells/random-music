/**
 * Return an integer between min (inclusive) and max (exclusive).
  */
function getRandomInt(min: number, max: number): number {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min) + min);
}

/**
  * Return a random element of `array`
  */
function getRandomElement<T>(array: T[]): T {
  let index = getRandomInt(0, array.length)
  return array[index]
}

export { getRandomInt, getRandomElement }
