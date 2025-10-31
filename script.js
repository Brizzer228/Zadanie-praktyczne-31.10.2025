document.getElementById("oblicz").addEventListener("click", function(){
    let waga = document.getElementById("waga").value;
    let wzrost = document.getElementById("wzrost").value;
    let wynik = document.getElementById("wynik");

    if(!waga || !wzrost || isNaN(waga) || isNaN(wzrost)){
        wynik.style.color = "red";
        wynik.innerHTML = "Wprowadź poprawne dane!";
        return;
    }

    if(Number(wzrost) === 0){
        wynik.style.color = "pink";
        wynik.innerHTML = "Ty głuptasie ^_o!";
        return;
    }

    let bmi = (waga / Math.pow(wzrost / 100, 2)).toFixed(2);

    let text = `Twoje BMI wynosi: ${bmi}<br>`;

    if(bmi < 18.5){
        wynik.style.color = "blue";
        text += "Niedowaga";
    } else if(bmi < 24.9){
        wynik.style.color = "green";
        text += "Waga prawidłowa";
    } else if(bmi < 29.9){
        wynik.style.color = "orange";
        text += "Nadwaga";
    } else {
        wynik.style.color = "red";
        text += "Otyłość";
    }

    wynik.innerHTML = text;
});