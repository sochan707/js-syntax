let vote1 = ["a","b","c","a","b","a"];
let vote2 = ["a","b","c","a","b"];
let vote3 = [];

function findWinner(vote) {
    if (!vote || vote.length === 0) {
        return "There is no winner";
    }

    let a = 0, b = 0, c = 0;

    for (let i = 0; i < vote.length; i++) {
        if (vote[i] == "a"){
            a++;
        } else if (vote[i] == "b"){
            b++;
        } else if (vote[i] == "c"){
            c++;
        }
    }

    const maxVotes = Math.max(a, b, c);

    const winners = [];
    if (a === maxVotes) winners.push("A");
    if (b === maxVotes) winners.push("B");
    if (c === maxVotes) winners.push("C");

    if (winners.length === 1) {
        return `${winners[0]} is the winner`;
    } else if (winners.length > 1) {
        return `${winners.join(" and ")} are winners`;
    }
}

console.log(findWinner(vote1));
console.log(findWinner(vote2));
console.log(findWinner(vote3));
