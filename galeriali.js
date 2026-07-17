$(document).ready(function() {
 
    $('.gallery-grid').magnificPopup({
        delegate: 'a', 
        type: 'image',
        gallery: {
            enabled: true, 
            navigateByImgClick: true,
            preload: [0,2] 
        },
        image: {
            titleSrc: 'title', 
            verticalFit: true,
            markup: '<div class="mfp-figure">'+
                    '<div class="mfp-close"></div>'+
                    '<div class="mfp-img"></div>'+
                    '<div class="mfp-bottom-bar">'+
                    '<div class="mfp-title"></div>'+
                    '<div class="mfp-counter"></div>'+
                    '</div>'+
                    '</div>'
        },
        zoom: {
            enabled: true, 
            duration: 300,
            easing: 'ease-in-out'
        },
        mainClass: 'mfp-with-zoom', 
        callbacks: {
            beforeOpen: function() {
               
                this.st.image.markup = this.st.image.markup.replace('mfp-figure', 'mfp-figure mfp-with-anim');
                this.st.mainClass = this.st.el.attr('data-effect');
            },
            open: function() {
               
                $('body').css('overflow', 'hidden');
            },
            close: function() {
                
                $('body').css('overflow', '');
            }
        }
    });

    if ('ontouchstart' in window) {
        $('.gallery-item').on('touchstart', function() {
            $(this).addClass('hover-effect');
        });
        
        $('.gallery-item').on('touchend', function() {
            $(this).removeClass('hover-effect');
        });
    }
});