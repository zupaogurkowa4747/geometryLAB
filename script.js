function pokazFigure(wybranaFigura) {
    wszystkieFigury.forEach(function(figura) {
        figura.style.display = "none";
    })
    wybranaFigura.style.display = "block";
}

function pokazFormularz(wybranyFormularz) {
    wszystkieFormularze.forEach(function(formularz) {
        formularz.style.display = "none";
    })
    wybranyFormularz.style.display = "block";
}

const wszystkiePrzyciski = document.querySelectorAll(".button-group button")
wszystkiePrzyciski[0].classList.add("aktywny")
const wszystkieFigury = document.querySelectorAll(".figury > *")

let aktualnaFigura = wszystkieFigury[0]

const wszystkieFormularze = document.querySelectorAll(".figury > * > .pole, .figury > * > .obwod, .figury > * > .poleobwod")

const wszystkieButtonyFormularzy = document.querySelectorAll("#buttonPole, #buttonObwod, #buttonObydwa")

wszystkiePrzyciski.forEach(function(przycisk, index) {
    przycisk.addEventListener("click", function() {
        pokazFigure(wszystkieFigury[index])
        aktualnaFigura = wszystkieFigury[index]
        wszystkiePrzyciski.forEach(function(przycisk) {
            przycisk.classList.remove("aktywny")
        })
        przycisk.classList.add("aktywny")
    })
})

function PoleIObwod(a, b) {
    const pole = a * b
    const obwod = 2 * a + 2 * b 
    return { pole, obwod };
     }

const poleKwadrat = document.getElementById("poleKwadrat")
const inputpole = document.getElementById("podstawaKwadrat")
inputpole.addEventListener("input", function() {
    const a = Number(document.getElementById("podstawaKwadrat").value)
        if (a <= 0) {  
        poleKwadrat.textContent = "Bok musi być większy niż 0.";
    } else {
            const wynik = PoleIObwod(a, a)
            poleKwadrat.textContent = "Pole wynosi: "+wynik.pole+", a obwód: "+wynik.obwod;
    }

})

const poleProstokat = document.getElementById("poleProstokat")
const inputA = document.getElementById("podstawaProstokatA")
const inputB = document.getElementById("podstawaProstokatB")
function aktualizujProstokat() {
    const a = Number(document.getElementById("podstawaProstokatA").value)
    const b = Number(document.getElementById("podstawaProstokatB").value)
    if (a <= 0 || b <=0) {
        poleProstokat.textContent = "Boki muszą być większe niż 0."
    } else {
            const wynik = PoleIObwod(a, b)
            poleProstokat.textContent = "Pole wynosi: "+wynik.pole+", a obwód: "+wynik.obwod;
    }

}

inputA.addEventListener("input", aktualizujProstokat)
inputB.addEventListener("input", aktualizujProstokat)

const poleTrojkat = document.getElementById("poleTrojkat")

const podstawaTrojkatPole = document.getElementById("podstawaTrojkat")
const wysokoscTrojkatPole = document.getElementById("wysokoscTrojkat")

function aktualizujTrojkat() {
    const podstawaTrojkat = Number(podstawaTrojkatPole.value)
    const wysokoscTrojkat = Number(wysokoscTrojkatPole.value)
    if (podstawaTrojkat <= 0 || wysokoscTrojkat <= 0) {
        poleTrojkat.textContent = "Boki muszą być większe niż 0."
    } else {
        const wzorPole = podstawaTrojkat * wysokoscTrojkat / 2
        const wzorObwod = podstawaTrojkat * 3
        poleTrojkat.textContent = "Pole wynosi: "+wzorPole+", a obwód: "+wzorObwod;
    }
}

podstawaTrojkatPole.addEventListener("input", aktualizujTrojkat)
wysokoscTrojkatPole.addEventListener("input", aktualizujTrojkat)

const poleTrapez = document.getElementById("poleTrapez")

const podstawaTrapez1Pole = document.getElementById("podstawaTrapez1")
const podstawaTrapez2Pole = document.getElementById("podstawaTrapez2")
const wysokoscTrapezPole = document.getElementById("wysokoscTrapez")


function aktualizujTrapez() {
    const podstawaTrapez1 = Number(podstawaTrapez1Pole.value)
    const podstawaTrapez2 = Number(podstawaTrapez2Pole.value)
    const wysokoscTrapez = Number(wysokoscTrapezPole.value)
    if (podstawaTrapez1 <= 0 || podstawaTrapez2 <= 0 || wysokoscTrapez <= 0 ) {
        poleTrapez.textContent = "Boki muszą być większe niż 0."
    } else {
        const wzorPole = (podstawaTrapez1 + podstawaTrapez2) * wysokoscTrapez / 2
        poleTrapez.textContent = "Pole wynosi: "+wzorPole+", a obwód wynosi ?? PEWNIE USUNE TEN OBWOD BO BEDZIE NOWA ZAKLADKA"
    }
}

podstawaTrapez1Pole.addEventListener("input", aktualizujTrapez)
podstawaTrapez2Pole.addEventListener("input", aktualizujTrapez)
wysokoscTrapezPole.addEventListener("input", aktualizujTrapez)

const poleRownoleglobok = document.getElementById("poleRownoleglobok")

const podstawaRownoleglobokPole = document.getElementById("podstawaRownoleglobok")
const ramieRownoleglobokPole = document.getElementById("ramieRownoleglobok")
const wysokoscRownoleglobokPole = document.getElementById("wysokoscRownoleglobok")

function aktualizujRownoleglobok() {
    const podstawaRownoleglobok = Number(podstawaRownoleglobokPole.value)
    const ramieRownoleglobok = Number(ramieRownoleglobokPole.value)
    const wysokoscRownoleglobok = Number(wysokoscRownoleglobokPole.value)
    if (podstawaRownoleglobok <= 0 || ramieRownoleglobok <= 0 || wysokoscRownoleglobok <= 0) {
        poleRownoleglobok.textContent = "Boki muszą być większe niż 0." 
    } else {
        const wzorPole = podstawaRownoleglobok * wysokoscRownoleglobok
        const wzorObwod = podstawaRownoleglobok * 2 + ramieRownoleglobok * 2
        poleRownoleglobok.textContent = "Pole wynosi: "+wzorPole+", a obwód: "+wzorObwod;
    }
}

podstawaRownoleglobokPole.addEventListener("input", aktualizujRownoleglobok)
ramieRownoleglobokPole.addEventListener("input", aktualizujRownoleglobok)
wysokoscRownoleglobokPole.addEventListener("input", aktualizujRownoleglobok)

const poleRomb = document.getElementById("poleRomb")

const przekatnaRomb1Pole = document.getElementById("przekatnaRomb1")
const przekatnaRomb2Pole = document.getElementById("przekatnaRomb2")

function aktualizujRomb() {
    const przekatnaRomb1 = Number(przekatnaRomb1Pole.value)
    const przekatnaRomb2 = Number(przekatnaRomb2Pole.value)
    if (przekatnaRomb1 <= 0 || przekatnaRomb2 <= 0) {
        poleRomb.textContent = "Boki muszą być większe niż 0." 
    } else {
        const wzorPole = przekatnaRomb1 * przekatnaRomb2 / 2
        poleRomb.textContent = "Pole wynosi: "+wzorPole+", a obwód wynosi ?? PEWNIE USUNE TEN OBWOD BO BEDZIE NOWA ZAKLADKA"
    }
}

przekatnaRomb1Pole.addEventListener("input", aktualizujRomb)
przekatnaRomb2Pole.addEventListener("input", aktualizujRomb)
