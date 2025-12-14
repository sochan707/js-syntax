let s = "I want chocolate cake"

function wordCount(sentence){
    let words = sentence.split(" ");
    return words.length;
}

console.log(wordCount(s));