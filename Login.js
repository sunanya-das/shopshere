
const myemail=document.getElementById("email")
const mypassword=document.getElementById("password")
const button=document.getElementById("btn")

button.addEventListener("click",(e)=>{
    e.preventDefault()
     
    const emailvalue=myemail.value 
    const passwordvalue=mypassword.value 
    
    const result=localStorage.getItem("users")
    console.log(result);


    //string to object
    const res=JSON.parse(result) || []
    console.log(res);

    const user=res.find(item=>
       emailvalue==item.emailvalue &&
       passwordvalue==item.passwordvalue
    )

    if(user){
        alert("Login Successfully")
        localStorage.setItem("loggedInUser", JSON.stringify(user))
        window.location.href="./Ecoomerce./index.html"
    }else{
        return alert("Login Faild")
    }
})