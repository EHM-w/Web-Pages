(function($){
    $(function(){

        // PŘI KLIKNUTÍ SCROLLNE

        $(".listnace_scroll").click(function(){
            $("html, body").animate({scrollTop: $(".empty_space_listnace").offset().top}, 1500);
        });

        $(".jehlicnany_scroll").click(function(){
            $("html, body").animate({scrollTop: $(".empty_space_jehlicnany").offset().top}, 1500);
        });

        $(".sazenice_scroll").click(function(){
            $("html, body").animate({scrollTop: $(".empty_space_sazenice").offset().top}, 1500);
        });

        $(".trvalky_scroll").click(function(){
            $("html, body").animate({scrollTop: $(".empty_space_trvalky").offset().top}, 1500);
        });

        $(".vune_scroll").click(function(){
            $("html, body").animate({scrollTop: $(".empty_space_vune").offset().top}, 1500);
        });

        $(".fotogalerie_scroll").click(function(){
            $("html, body").animate({scrollTop: $(".empty_space_fotogalerie").offset().top}, 1500);
        });

        $(".kontakt_scroll").click(function(){
            $("html, body").animate({scrollTop: $(".empty_space_kontakt").offset().top}, 1500);
        });

        // PŘI KLIKNUTÍ OTEVŘE MENU
        $(".menu_img").click(function(){
            $("nav ul").fadeToggle ();
        });

            $(".menu_img").click(function(){
            if($(".menu_img").attr("src") == "obrazky/Menu_logo.png")
            {
                $($(".menu_img").attr("src","obrazky/bily_krizek.png"));
            }
            else
            {
                $($(".menu_img").attr("src","obrazky/Menu_logo.png"));
            }

            
        });

        $(".kontakt_img").click(function(e){
    e.preventDefault(); // Zabrání skoku na začátek stránky kvůli href="#"
    window.location.href = "Kontakty.html"; // Přesměruje na stránku
});
    });
})(jQuery);