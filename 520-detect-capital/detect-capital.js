
var detectCapitalUse = function(word) {
    
    const isAllCapital = word === word.toUpperCase();

    const isNoCapital = word === word.toLowerCase();

    const isFirstCapital = word[0] === word[0].toUpperCase() && word.slice(1) === word.slice(1).toLowerCase();

    return isAllCapital || isNoCapital || isFirstCapital;

};