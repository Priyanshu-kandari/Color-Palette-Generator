const generateBtn = document.getElementById("generate-btn");
const paletteContainer = document.querySelector(".palette-container")


generateBtn.addEventListener("click", generatePalette);

paletteContainer.addEventListener("click", (e)=>{
    if(e.target.classList.contains("copy-btn")){
        const hexvalue = e.target.previousElementSibling.innerText

        navigator.clipboard.writeText(hexvalue)
        .then(()=>ShowCopySuccess(e.target))
        .catch((err)=>console.log(err))
    }else if(e.target.classList.contains("color")){
        const hexvalue = e.target.nextElementSibling.querySelector(".hex-value").textContent;
        const copybtn = e.target.nextElementSibling.querySelector(".copy-btn");


        navigator.clipboard.writeText(hexvalue)
        .then(()=>ShowCopySuccess(copybtn))
        .catch((err)=>console.log(err))
    }
});

function ShowCopySuccess(copybtn){
    copybtn.classList.remove("far", "fa-copy");
    copybtn.classList.add("fas", "fa-check");
    copybtn.style.color = "#48bb78"

    setTimeout(()=>{
        copybtn.classList.remove("fas", "fa-check");
        copybtn.classList.add("far", "fa-copy");
        copybtn.style.color = ""
    },1500)

}

function generatePalette(){
    const colors = [];
    for(let i = 0; i<5 ; i++){
        colors.push(generateRandomColor())
    }

    updatePaletteDisplay(colors)
}

function generateRandomColor(){
    const letters = "0123456789ABCDEF";
    let color = "#"

    for(let i = 0; i<6; i++){
        color += letters[Math.floor(Math.random()*16)]
    }

    return color
}

function updatePaletteDisplay(colors){
    const colorBoxes = document.getElementsByClassName("color-box")
    Array.from(colorBoxes).forEach((box,index) => {
        const color = colors[index]
        const colorDiv = box.querySelector(".color")
        const hexvalue = box.querySelector(".hex-value")

        colorDiv.style.backgroundColor = color;
        hexvalue.innerText = color
    });
}

generatePalette()