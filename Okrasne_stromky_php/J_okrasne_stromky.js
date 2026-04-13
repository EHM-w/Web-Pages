$(document).ready(function() {
    
    // Použijeme off('click'), abychom zamezili dvojitému spuštění na mobilech
    $(".menu_img").off("click").on("click", function(e) {
        
        // Zabráníme jakémukoliv nechtěnému probliknutí nebo posunu stránky
        e.preventDefault(); 

        // 1. Zastaví předchozí animaci a otevře/zavře menu
        $("nav ul").stop().fadeToggle();

        // 2. Zjistí aktuální adresu obrázku
        var aktualniObrazek = $(this).attr("src");

        // 3. Zkontroluje, jestli adresa OBSAHUJE název loga
        if(aktualniObrazek.indexOf("Menu_logo.png") !== -1) {
            // Změní na křížek
            $(this).attr("src", "obrazky/bily_krizek.png");
        } else {
            // Vrátí logo
            $(this).attr("src", "obrazky/Menu_logo.png");
        }
        
    });

});