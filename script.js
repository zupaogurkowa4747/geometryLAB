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

function pokazFigure(wybranaFigura) {
    wszystkieFigury.forEach(function(figura) {
        figura.style.display = "none";
    })
    wybranaFigura.style.display = "block";
}

const wszystkiePrzyciski = document.querySelectorAll("button")


console.log(wszystkiePrzyciski)
const kwadratButton = document.getElementById("kwadratbutton")
const prostokatButton = document.getElementById("prostokatbutton")
const trojkatButton = document.getElementById("trojkatbutton")
const trapezButton = document.getElementById("trapezbutton")
const rownoleglobokButton = document.getElementById("rownoleglobokbutton")
const rombButton = document.getElementById("rombbutton")

const wszystkieFigury = document.querySelectorAll(".figury > *")

wszystkiePrzyciski.forEach(function(przycisk, index) {
    przycisk.addEventListener("click", function() {
        pokazFigure(wszystkieFigury[index])
    })
})
