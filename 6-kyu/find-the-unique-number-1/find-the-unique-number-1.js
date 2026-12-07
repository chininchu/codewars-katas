function findUniq(arr) {
  const counts = new Map();
​
  for (const num of arr) {
    counts.set(num, (counts.get(num) || 0) + 1);
  }
​
  for (const [key, value] of counts) {
    if (value === 1) {
      return key;
    }
  }
}