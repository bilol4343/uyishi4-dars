function task16(){
    let summa = prompt("Pulni kriting : ")
    summa = Number(summa)
    if (summa > 500000){
        let chegirma = summa * 0.1
        let tolov = summa - chegirma

        alert("Sizga 10% chegirma berildi: " + tolov)
    }else{
        alert("Sizga chegirma berilmaydi Ozini tolang: " + summa)
    }
}
task16();