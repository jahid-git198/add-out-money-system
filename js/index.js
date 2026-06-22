const addMoney = document.getElementById("show-add-money")
const cashMoney = document.getElementById("show-cash-out")

const addMoneyForm = document.getElementById("addmoney-form")
const cashMoneyOutForm = document.getElementById("cashout-filt")

addMoney.addEventListener("click", (e) => {
        e.preventDefault();
    addMoneyForm.classList.remove("hidden")
    cashMoneyOutForm.classList.add("hidden")

})

cashMoney.addEventListener("click", (e) => {
        e.preventDefault();
    cashMoneyOutForm.classList.remove("hidden")
    addMoneyForm.classList.add("hidden")

})


//    Add money fucntion 



const addmoney = document.getElementById("money-click")

addmoney.addEventListener("click", (e) => {
        e.preventDefault();


    const amountmoney = parseFloat(document.getElementById("amount-money").value)
   
    console.log(amountmoney)
    const pin = document.getElementById("pin-number-check").value
       
    if (pin.length === 4) {
        const balance = parseFloat(document.getElementById("avarest-money").innerText) 
        const Newbalanc = balance + amountmoney 
        console.log( Newbalanc)
        document.getElementById("avarest-money").innerText = Newbalanc
         alert("welcome")
        //  save data 
         localStorage.setItem("addbalance" , Newbalanc)
        
       
    }
    else{
         alert(" wrong pin ")
    }
//    data save 
     

})

window.addEventListener( "load", () =>{
     const savebalance = localStorage.getItem("addbalance")
     if( savebalance){
      document.getElementById("avarest-money").innerText = savebalance
     }
})

//  cash out from 

 const cashout = document.getElementById("add-cash-click")

 cashout.addEventListener( "click" , (e) =>{
        e.preventDefault();
      console.log("hello")
      const cashoutmoney = parseFloat( document.getElementById("cashout-money").value)
      cashoutmoney.value = ""
     const pincash = document.getElementById("pin-number-check-cashout").value

     if( pincash.length === 4){
               const balance = parseFloat(document.getElementById("avarest-money").innerText) 
        const Newbalanc = balance - cashoutmoney 
        console.log( Newbalanc)
        document.getElementById("avarest-money").innerText = Newbalanc
        alert("welcome")
        localStorage.setItem("cashoutbalance",Newbalanc)
     }
     else{
         alert("check pin")
     }
      
     
 })
 window.addEventListener("load", () => {
     const savecashout = localStorage.getItem("cashoutbalance")
     if(savecashout){
         document.getElementById("avarest-money").innerText = savecashout
     }
 })