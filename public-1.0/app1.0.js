 /* // MODAL // */
 const modalElement = document.querySelector(".main__modal-1-0");
 const modalMozaic = document.querySelector(".main__modal__mozaic-1-0");
 const clsBtn = document.querySelector(".main__modal-1-0-btn-1-0");

 window.addEventListener("DOMContentLoaded", () => {
  const isSeen = localStorage.getItem("modalShown")
  
  if(!isSeen) {
    modalElement.classList.remove("off")
    modalMozaic.classList.remove("off")
    localStorage.setItem("modalShown", "true")
  }

   else{ 
   modalElement.classList.add("off")
   modalMozaic.classList.add("off")
}
 });

 clsBtn.addEventListener("click", () => {
 modalElement.classList.add("off")
 modalMozaic.classList.add("off")
 })
 
 /* // SD // */
 
 const vElement = document.querySelector(".main__video-1-0");
 const btnElement = document.querySelector(".main__btn-img-1-3");

 function btnFn() {
if(btnElement.getAttribute("src") === "Resource-Files-1-0/Icon-1.0/pause-icon.png") {
       btnElement.setAttribute("src", "Resource-Files-1-0/Icon-1.0/start-icon.png")
   }
   else{btnElement.setAttribute("src", "Resource-Files-1-0/Icon-1.0/pause-icon.png")}
  }

 document.addEventListener("keydown", (e) => {
  if(e.key === "A" || e.key === "a") {
   vElement.muted = !vElement.muted
   vElement.play()
   btnFn()
  } 

});

  btnElement.addEventListener("click", () => {
   vElement.muted = !vElement.muted
   vElement.play()
    btnFn()
  })

 /* // MENU // */

 const mnElement = document.querySelector(".main__card-1-0");
 const mnBtn = document.querySelector(".main__button-1-0");

 mnBtn.addEventListener("click", () => {
mnElement.classList.toggle("active")
 });


 
 /* // 1.1v // */