const wynikProstokataPrzycisk = document.getElementById("wynikProstokataPrzycisk");
const poleProstokata = document.getElementById("poleProstokata")
wynikProstokataPrzycisk.addEventListener("click", function() {
    const a = Number(document.getElementById("liczbaa").value)
    const b = Number(document.getElementById("liczbab").value)
    if ((a <= 0 || b <= 0)) {
        poleProstokata.textContent = "Boki muszą być większe niż 0." 
    } else {
        const area = a * b
        const perimeter = 2 * a + 2 * b
        poleProstokata.textContent = "Pole prostokąta wynosi: "+area+", a obwód: "+perimeter;
    }
    
})

