const rect = document.querySelector("#center")

rect.addEventListener('mousemove', function(details) {
  let rectangeLocation = rect.getBoundingClintReat();
  let rectInsideVal = details.clientX - rectanglelocation.left;

  if (rectInsideVal < rectangeLocation.width/2) {

  }else {
    
  }
})