function getrandomColor() {
    let letters = "0123456789ABCDEF"
    let color = "#"

    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
        console.log(color);

    }
    return color;
}

document.getElementById("changeColorBtn").addEventListener("click", () =>{
  const colorChanger = getrandomColor();
  document.body.style.backgroundColor = colorChanger
  
//   its your choice
//   document.getElementById('heading').style.color = colorChanger;
})

 getrandomColor();

