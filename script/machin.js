function getValueFromInput(Id) {

    const input = document.getElementById(Id);
    const value = input.value;
    return value;

}


function getbalance(){

    const balanceamount = document.getElementById("balance");
    const balance = balanceamount.innerText;
    return Number(balance); 
}


function setbalance(newbalance){

    const balanceamount = document.getElementById("balance");
    balanceamount.innerText = newbalance;

}



function showOnly(id){

    const addmoneysection = document.getElementById("add-money");
    const cashoutsection = document.getElementById("cashout");
    const historysection = document.getElementById("history");

    addmoneysection.classList.add("hidden");
    cashoutsection.classList.add("hidden");
    historysection.classList.add("hidden");

    const sectionToShow = document.getElementById(id);
    sectionToShow.classList.remove("hidden");




    
}