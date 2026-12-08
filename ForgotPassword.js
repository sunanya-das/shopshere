const myemail = document.getElementById("email")
const mypassword = document.getElementById("password")
const button = document.getElementById("btn")

button.addEventListener("click",(e)=>{
    e.preventDefault()

    const emailvalue=myemail.value  
    const passwordvalue=mypassword.value 

    const result=localStorage.getItem("users")
    const res=JSON.parse(result)

    const user=res.find(item=> emailvalue==item.emailvalue)

    if(user){
        user.passwordvalue=passwordvalue
        localStorage.setItem("users",JSON.stringify(res))
        
        alert("Password Reset Successfully")
        window.location.href="./Login.html"
    }else{
        return alert("Email Not Found")
    }
})