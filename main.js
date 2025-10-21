const buttonRight = document.getElementById('next');
        const buttonLeft = document.getElementById('prev');
    
        buttonRight.onclick = function () {
          document.getElementById('slider').scrollLeft += 950;
        };
        buttonLeft.onclick = function () {
          document.getElementById('slider').scrollLeft -= 950;
        };