let colorbtn = document.querySelector(".color-btn");




colorbtn.addEventListener('click',()=>{
    console.log('the button was clicked')
    
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    let getcolor = `rgb(${r}, ${g}, ${b})`;

    let divBox = document.querySelectorAll(".box");

    divBox.forEach((div) => {
      div.style.backgroundColor = getcolor;
    });
    
    
})