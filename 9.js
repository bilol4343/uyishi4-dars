function task9() {
    let havo = prompt("Havo haroratini kiriting: ");
    havo = Number(havo);   

    if (havo < 0) {
        alert("Havo sovuq");
    } else if (havo >= 0 && havo <= 20) {
        alert("Havo iliq");
    } else if (havo > 20 && havo <= 30) {
        alert("Havo issiq");
    } else {
        alert("Havo juda issiq");
    }
}
task9();