function race(v1, v2, g) {
  if (v2 <= v1) {
    return null;
  }
​
  const timeToCatchUp = g / (v2 - v1);
  const hours = Math.floor(timeToCatchUp);
  const minutes = Math.floor(timeToCatchUp * 60 % 60);
  const seconds = Math.floor(timeToCatchUp * 3600 % 60);
​
  return [hours, minutes, seconds];
}