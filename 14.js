function task14(){

    let a = prompt("1 chi  sonni kiriting: ");
    a = Number(a);

    let b = prompt("2 chi sonni kiriting: ");
    b = Number(b);
    
    if (a > b) {
        alert("1 chi son 2 chi sondan katta");
    } else if (a < b) {
        alert("1 chi son 2 chi sondan kichik");
    } else {
        alert("1 chi son 2 chi songa teng");
    }
}
task14();