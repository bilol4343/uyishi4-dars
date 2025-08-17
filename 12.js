function task12() {
    let age = prompt("Yoshini krit: ");
    age = Number(age);

    let tur = prompt("Moshina turini krit (1, 2): ")

    if (age >=18 && tur === "1") {
        alert("Moshinani xaydashin mumkin go")
    } else{
        alert("Moshinani xaydashin mumkin emas")
    }
}
task12();