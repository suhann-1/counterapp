const decBtn = document.getElementById("decBtn")
const incBtn = document.getElementById("incBtn")
const resBtn = document.getElementById("reBtn")
const countlabel = document.getElementById("countLabel")
let count = 0

incBtn.addEventListener("click", () => {
    count++
    countlabel.textContent = count
}) 
decBtn.addEventListener("click",()=>{
    count--
    countlabel.textContent=count
})                                                                                                                                                                                                                                         
resBtn.addEventListener("click",()=>{
    count=0
    countlabel.textContent=count
})