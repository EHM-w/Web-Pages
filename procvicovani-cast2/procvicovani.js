(function($){
    $(function(){

        $(".o_nas_scroll").click(function(){
            $("html, body").animate({scrollTop: $(".empty_space").offset().top}, 1000);
        });

                $(".fotogalerie_scroll").click(function(){
            $("html, body").animate({scrollTop: $(".empty_space_first").offset().top}, 1000);
        });

                $(".recenze_scroll").click(function(){
            $("html, body").animate({scrollTop: $(".recenze").offset().top}, 1000);
        });

                $(".kontakt_scroll").click(function(){
            $("html, body").animate({scrollTop: $(".celek_pata_scroll").offset().top}, 1000);
        });

                $(".hamburger").click(function(){
            $("nav ul").fadeToggle ();
        });

        $(".hamburger").click(function(){
            if($(".hamburger").attr("src") == "obrazky/menu.png")
            {
                $($(".hamburger").attr("src","obrazky/bily_krizek.png"));
            }
            else
            {
                $($(".hamburger").attr("src","obrazky/menu.png"));
            }
        });

    });
}) (jQuery);

