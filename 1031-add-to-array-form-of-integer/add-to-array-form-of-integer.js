var addToArrayForm = function(num, k) {
    let result = [];

    for (let i = num.length - 1; i >= 0; i--) {
        k += num[i];

        result.unshift(k % 10);

        k = Math.floor(k / 10);
    }

    while (k > 0) {
        result.unshift(k % 10);
        k = Math.floor(k / 10);
    }

    return result;
};