$(document).ready(function() {
   
    var $grid = $('.grid').imagesLoaded(function() {
        $grid.masonry({
            itemSelector: '.grid-item',
            columnWidth: '.grid-item',
            percentPosition: true,
            gutter: 20,
            transitionDuration: '0.6s'
        });
    });

  
    $('.filter-button').on('click', function() {
        var filterValue = $(this).attr('data-filter');
        
        
        $('.filter-button').removeClass('active');
        $(this).addClass('active');
        
    
        $grid.masonry('remove', $grid.find('.grid-item'))
            .masonry('appended', $grid.find('.grid-item'))
            .masonry();
        
        if (filterValue === '*') {
            $('.grid-item').show();
        } else {
            $('.grid-item').not(filterValue).hide();
            $(filterValue).show();
        }
        
      
        $grid.masonry('layout');
    });

  
    $(window).on('resize', function() {
        $grid.masonry('layout');
    });
});