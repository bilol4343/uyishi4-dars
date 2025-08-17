function task10() {
    let net = prompt("Internetni kriting: ");
    net = NUmber(net);

    if (net < 50){
        alert("Internet sekin");
    }else if (net >=50 && net <=100){
        alert("internet yaxshi")
    } else if (net >100 ){
        alert("Internet qchu")
    }
}
task10();