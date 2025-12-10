function getCocktail() {
    const checkboxes = document.querySelectorAll("input[type='checkbox']:checked");

    let prefs = [];
    checkboxes.forEach(cb => prefs.push(cb.value));

    let result = document.getElementById("result");

    if (prefs.includes("sansAlcool")) {
        result.innerText = "Ton cocktail parfait : Gin Tonic Sans Alcool 🍃";
    } 
    else if (prefs.includes("floral")) {
        result.innerText = "Ton cocktail parfait : Le Clover Club 🌸";
    }
    else if (prefs.includes("epice")) {
        result.innerText = "Ton cocktail parfait : Le Negroni épicé 🔥";
    }
    else if (prefs.includes("fort")) {
        result.innerText = "Ton cocktail parfait : Le Dry Martini 🍸";
    }
    else if (prefs.includes("leger")) {
        result.innerText = "Ton cocktail parfait : Le Gin Fizz 🍋";
    }
    else {
        result.innerText = "Sélectionne au moins une préférence 😉";
    }
}
