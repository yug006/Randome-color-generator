let hex = "0123456789ABCDEF"
let hexInput = document.querySelector("#hex")
let colorBox = document.querySelector(".color-box")
let btn = document.querySelector("#copy")



function generateColor(){


btn.addEventListener("click",()=>{
let string = ""

for (let i = 0; i < 6; i++) {
let  randomeidx =  Math.floor(Math.random()*16)

string+=hex[randomeidx]
}
let color = "#" + string
colorBox.style.backgroundColor = color
hexInput.value = color
})

hexInput.addEventListener("click",()=>{

navigator.clipboard.writeText(hexInput.value)



})




}

generateColor()