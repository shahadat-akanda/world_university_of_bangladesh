// preloder js
$(window).load(function () {
    $("#preloder").delay(100).fadeOut("slow");
});


// back to top
var btn = $('#back_to_top');
$(window).scroll(function () {
    if ($(window).scrollTop() > 300) {
        btn.css("display", "inline-block");
    } else {
        btn.css("display", "none");
    }
});

btn.on('click', function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: 0 }, '900');
});