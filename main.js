// ndefini les varriables 9bel //
const input = document.querySelector("input");
const showHide = document.querySelector(".show-hide"); 
const indicator = document.querySelector(".indicator");
const iconText = document.querySelector(".icon-text");
const text = document.querySelector(".text");  
const errorIcon = document.querySelector(".error-icon");   

// nred el password visible when we click on the eye icon
showHide.addEventListener("click", () => {
    if(input.type === "password"){
        input.type = "text";
        showHide.classList.replace("fa-eye-slash","fa-eye");   // nbdl l icon men eye-slash l eye
    }
    else{
        input.type ="password";
        showHide.classList.replace("fa-eye","fa-eye-slash");   // nbdl l icon men eye l eye-slash
    }
})
  
// regex (hach y3awnouna bach naerfu ila lpass fih letters/numbers/ symbols)
let alphabet = /[a-zA-Z]/;
let numbers = /[0-9]/;
let symbols = /[!@#$%^&*?_()\-=+~]/;       

// ki nktbou password yben l message 3la hasab el strength taeo
input.addEventListener("keyup", () => {
    let val = input.value;
    indicator.classList.add("active");   // ndiru add lel class "active" bach yben l indicator

    if(val.length <= 3 && (val.match(alphabet) || val.match(numbers))) {
        text.textContent = "Password is very weak ❌";   // ki ykoun 9sir w fih ghy letters wela numbers
        text.style.color = "red";   // tae l text
        input.style.borderColor = "red";   // tae lborder                
        errorIcon.style.color = "red";    // (!)               
    } 
    else if(val.length > 6 && val.match(alphabet) && val.match(numbers) && val.match(symbols)) {
        text.textContent = "Password is strong ✅";   // ki ykoun twil w fih letters w numbers w symbols
        text.style.color = "lightgreen";
        input.style.borderColor = "lightgreen";         
        errorIcon.style.color = "lightgreen";           
    } 
    else if(val.length > 3 && val.match(alphabet) && val.match(numbers)) {
        text.textContent = "Password is medium ⚠️";   // ki ykoun fih  ghy letters w numbers
        text.style.color = "orange";
        input.style.borderColor = "orange";         
        errorIcon.style.color = "orange";               
    } 
});





