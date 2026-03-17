document.getElementById("cashout-btn").addEventListener("click",function(){

    const cashoutNumber=getValueFromInput("cashout-num");


    if(cashoutNumber.length !== 11){
        alert("Invalid mobile number");
        return;
    }


    const currentbalance = getbalance();

    const cashoutAmount = getValueFromInput("cashout-amount");

    const newbalance = currentbalance - Number(cashoutAmount);




if(newbalance < 0){
        alert("invalid balance");
        return;
    }




const pin = getValueFromInput("cashout-pin");

if(pin === "1234"){
        alert("Cashout successful");
        setbalance(newbalance);

        const historry=document.getElementById("history-container");

        const newhistory = document.createElement("div");

        newhistory.classList.add("transaction-card");

        newhistory.innerHTML = `
            <div class="transaction-card p-5 bg-red-300">
                    cashout \$$${cashoutAmount} successful from ${cashoutNumber} at ${new Date()}
            </div>
        `;

        historry.appendChild(newhistory);


    } else {
        alert("Invalid pin");
        return;
    }


    
});  

  



















// document.getElementById("cashout-btn").addEventListener("click", function(){

//     const cashoutNumInput = document.getElementById("cashout-num");
//     const cashoutnum = cashoutNumInput.value;
//     console.log(cashoutnum);

//     if(cashoutnum.length !== 11){
//         alert("Invalid mobile number");
//         return;
//     }

//     const cashoutAmountInput = document.getElementById("cashout-amount");
//     const cashoutamount = cashoutAmountInput.value;
//     console.log(cashoutamount);

//     const balanceamount = document.getElementById("balance");
//     const balance = balanceamount.innerText;
//     console.log(balance);


//     const newbalance = Number(balance) - Number(cashoutamount);
//     console.log(newbalance);


//     if(newbalance < 0){
//         alert("invalid balance");
//         return;
//     }
//     console.log("new balance: " + newbalance);


//     const cashpininput = document.getElementById("cashout-pin");
//     const cashpin = cashpininput.value;
//     console.log(cashpin);
//     if(cashpin === "1234"){
//         alert("Cashout successful");
//         balanceElement.innerText = newbalance;
//     } else {
//         alert("Invalid pin");
//         return;
//     }
//     console.log(cashpin);

// }); 