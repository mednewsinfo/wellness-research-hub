$(document).ready(function() {
  // window.addEventListener("contextmenu", event => {
  //   event.preventDefault();
  // });
  let buttonClicked = false;
  setTimeout(() => {
    $("#popup-btn").show();
  }, 600000);
  setTimeout(() => {
    if(!buttonClicked){
      showOrder()
    }
  }, 720000);
  $("#popup-btn").click(function() {
    buttonClicked = true;
    showOrder() 
  });



  $("#popup").on("click", showOrder);

  function showOrder() {
 
    $("#popup").fadeOut();
    $("#popup-btn").hide();
   $("#order").fadeIn("fast", function() {
        $("html, body").animate(
          { scrollTop: $("#order").offset().top - 20 },
          200
        );
      });
      start_timer()
  }
});



var time = 600;
var intr;

function start_timer() {
  intr = setInterval(tick, 1000);
}

function tick() {
  time = time - 1;
  var mins = Math.floor(time / 60);
  var secs = time - mins * 60;
  if (mins == 0 && secs == 0) {
    clearInterval(intr);
  }
  secs = secs >= 10 ? secs : "0" + secs;
  $("#min").html("0" + mins);
  $("#sec").html(secs);
}
