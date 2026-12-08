const myname=document.getElementById("name")
const myemail=document.getElementById("email")
const mypassword=document.getElementById("password")
const button=document.getElementById("btn")

button.addEventListener("click",(e)=>{
    e.preventDefault()
    const namevalue=myname.value  
    const emailvalue=myemail.value 
    const passwordvalue=mypassword.value 
    console.log(namevalue);
    console.log(emailvalue);
    console.log(passwordvalue);

    const result={namevalue,emailvalue,passwordvalue}
    console.log(result);
    if(result.namevalue==""){
        return alert("Pleace valid input")
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(result);

    //object to string
    const res=JSON.stringify(users);
    console.log(res);

    localStorage.setItem("users",res);
    alert("Registration Sucessfully")
    window.location.href="./Login.html"
})