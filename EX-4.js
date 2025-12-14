let text1 = "aaaa bbb oo ii";

function countChar(text, findchar){
    if(!text || !findchar){
        return 0
    }

    let count = 0;
    for (let char of text){
        if(char == findchar){
            count++;
        } 
    }
    return count;
}

console.log(countChar(text1, "o"))
console.log(countChar(text1, "b"))
console.log(countChar(text1, "p"))


