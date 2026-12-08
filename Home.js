const myname=document.getElementById("name")
const btn=document.getElementById("log")

const result=localStorage.getItem("loggedInUser")
const res=JSON.parse(result)
myname.innerText=res.namevalue

btn.addEventListener("click",()=>{
    localStorage.removeItem("loggedInUser")
    window.location.href="./Registration.html"
})
