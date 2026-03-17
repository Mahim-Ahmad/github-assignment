document.getElementById("add-money-btn").addEventListener("click", function(){

    
    
    const bankAccount = getValueFromInput("add-money-bank");

    if(bankAccount=="Select a Bank"){
        alert("Please select a bank");
        return;
    }

    const accno = getValueFromInput("add-money-number");

    if(accno.length !== 11){
        alert("Invalid account number");
        return;
    }

    
    const addAmount = getValueFromInput("add-money-amount");

    if(addAmount <= 0){
        alert("Invalid amount");
        return;
    }


    const currentbalance = getbalance();

    const newbalance = currentbalance + Number(addAmount);

    const pin = getValueFromInput("add-money-pin");

    if(pin === "1234"){
        // alert("Money added successfully from "+bankAccount);
        alert(`Money added successfully from ${bankAccount} at ${new Date()}`);

        setbalance(newbalance);

        const historry=document.getElementById("history-container");

        const newhistory = document.createElement("div");

        newhistory.classList.add("transaction-card");

        newhistory.innerHTML = `
            <div class="transaction-card p-5 bg-green-300">
            add money successful from ${bankAccount} at ${new Date()}
            </div>
        `;

        historry.appendChild(newhistory);

    } 
    
    
    else {
        alert("Invalid pin");
        return;
    }
    


    
});