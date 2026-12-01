function PoleIObwod(a, b) {
    const pole = a * b
    const obwod = 2 * a + 2 * b 
    return { pole, obwod };
     }


const polekwadratu = document.getElementById("polekwadratu")
const inputpole = document.getElementById("akwadrat")
inputpole.addEventListener("input", function() {
    const a = Number(document.getElementById("akwadrat").value)
        if (a <= 0) {  
        polekwadratu.textContent = "Bok musi być większy niż 0.";
    } else {
            const wynik = PoleIObwod(a, a)
            polekwadratu.textContent = "Pole wynosi: "+wynik.pole+", a obwód: "+wynik.obwod;
    }

})



const poleProstokata = document.getElementById("poleProstokata")
const inputA = document.getElementById("liczbaa")
const inputB = document.getElementById("liczbab")
function aktualizujProstokat() {
    const a = Number(document.getElementById("liczbaa").value)
    const b = Number(document.getElementById("liczbab").value)
    if (a <= 0 || b <=0) {
        poleProstokata.textContent = "Boki muszą być większe niż 0."
    } else {
            const wynik = PoleIObwod(a, b)
            poleProstokata.textContent = "Pole wynosi: "+wynik.pole+", a obwód: "+wynik.obwod;
    }

}

inputA.addEventListener("input", aktualizujProstokat)
inputB.addEventListener("input", aktualizujProstokat)


function obliczZakupy(cena, ilosc) {
    const kosztZakupow = cena * ilosc
    if (kosztZakupow >= 100) {
        const KosztPoRabacie = kosztZakupow * 0.9
        return {kosztZakupow, KosztPoRabacie}   
    } else {
        return {kosztZakupow, KosztPoRabacie}
    }

}

console.log(obliczZakupy(20, 3))
console.log(obliczZakupy(50, 4))
console.log(obliczZakupy(25, 4))
    
