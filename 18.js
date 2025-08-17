function task18(){
    let sum = prompt("Summani kriting: ")
    sum = Number(sum)

    let yil = prompt("Yillik foizni kriting:" )
    yil = Number(yil)

    let qanchaga = prompt("Nechi yilga : ")
    qanchaga = Number(qanchaga)

    let obshiyt = (sum * yil * qanchaga) / 100
    alert("Sizning foizingiz: " + obshiyt + " so'm")
}
task18();