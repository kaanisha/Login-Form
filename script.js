const form=document.querySelector("#form");
const name=document.querySelector("#nameval")
const email=document.querySelector("#emailval")
const password=document.querySelector("#passval")
const cpassword=document.querySelector("#cpassval")

form.addEventListener("submit",(e)=>{
    if(!validation()){
      e.preventDefault();
    }
});
function validation(){
    const nameval=name.value.trim();
    const emailval=email.value.trim();
    const passval=password.value.trim();
    const cpassval=cpassword.value.trim();
    let success=true;

    if(nameval===''){
        setError(name,"please enter the name");
         success=false;
    }else{
        setSuccess(name);
    }
    if(emailval===''){
        setError(email,"please enter the email")
         success=false;
    }else if(!validEmail(emailval)){
        setError(email,"invalid email")
         success=false;
    }else{
        setSuccess(email);
    }
    if(passval===''){
        setError(password,"please enter the password")
         success=false;
    }else if(passval.length<8){
        setError(password,"password must contain 8 character")
         success=false;
    }else{
        setSuccess(password);
    }
    if(cpassval===''){
        setError(cpassword,"please enter the password")
        success=false;
    }else if(cpassval!==passval){
        setError(cpassword,"password does not match")
        success=false;
    }else{
        setSuccess(cpassword);
    }
   return success; 
}
function setError(element,message){
    const input=element.parentElement;
    const error=input.querySelector(".error")
    error.innerText=message;
    input.classList.add('error')
    input.classList.remove('success')

}
function setSuccess(element){
    const input=element.parentElement;
    const error=input.querySelector(".error")
    error.innerText='';
    input.classList.add('success')
    input.classList.remove('error')

}
function validEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}