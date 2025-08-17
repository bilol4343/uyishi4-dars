function task20(){
    let a = prompt("Birinchi sonni kiriting: ");
    a = Number(a);  
    let b = prompt("Ikkinchi sonni kiriting: ");
    b = Number(b);
    let c = prompt("Uchinchi sonni kiriting: ");
    c = Number(c);  

    let max = a
    if (b > max) {
        max = b;
    } else if (c > max) {
        max = c;
    }  
    alert("Eng katta son: " + max);
}
task20();