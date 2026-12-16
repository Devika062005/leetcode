
var reversePrefix = function(word, ch) {
    for(let i=0;i<word.length;i++){

        if( word[i]=== ch ){
        const reversedPrefix = word.slice(0,i+1).split("").reverse().join("")
        const rest = word.slice(i+1)

        return reversedPrefix + rest
        }    

    }

    return word
};