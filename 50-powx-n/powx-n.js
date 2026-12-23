var myPow = function (x, n) {
  if (n === 0) return 1;
  
  const isNegative = n < 0;
  let exp = Math.abs(n);
  let result = 1;
  let base = x;

  while (exp > 0) {
    if (exp % 2 === 1) {
      result *= base;
    }
    base *= base;
    exp = Math.floor(exp / 2);
  }

  return isNegative ? 1 / result : result;
};