function task5(){
    let son = Number(prompt("Intixon balini kriting"));

    if(son >= 90 && son <= 100 ) {
        alert("A");
    } else if ( son >= 80 && son <=89 ) {
        alert("B");
    } else if ( son >= 70 && son <= 79){
        alert("C");
    } else if (son >= 60 && son <= 69){
        alert("D");
    } else {
        alert("F");
    }
}
task5();