const billInput = document.getElementById("billAmount");
const peopleInput = document.getElementById("numberOfPeople");
const customTip = document.getElementById("btnCustom");
const tipButtons = document.querySelectorAll(".btntip");
const tipResult = document.getElementById("computedBoxTip");
const totalResult = document.getElementById("computedBoxAmount");
const resetButton = document.getElementById("resetButton");
let selectedTip = 0

//Calculate function
function calculateTip(){
    const bill = Number(billInput.value);
    const people = Number(peopleInput.value);

    //check value
    if(
        billInput.value === "" ||
        peopleInput.value === "" ||
        !Number.isFinite(bill) ||
        !Number.isFinite(people) ||
        bill<0 ||
        people <= 0 ||
        !Number.isInteger(people) ||
        selectedTip<0 ||
        !Number.isFinite(selectedTip)
    ){
        tipResult.textContent = "0,00 €";
        totalResult.textContent = "0,00 €";
        return;
    }

    //Calculate total Tip
    const totalTip = bill * selectedTip/100

    //Calculate Tip/person
    const tipPerPerson = totalTip / people;

    //Calculate total bill/person
    const totalPerPerson = (bill + totalTip) / people;

    //show results
    tipResult.textContent = tipPerPerson.toFixed(2) + " €";
    totalResult.textContent = totalPerPerson.toFixed(2) + " €";

}

tipButtons.forEach(button =>{
    button.addEventListener("click", () =>{
        //Erase personalised percentage
        selectedTip = Number(button.dataset.tip);
        customTip.value = "";

        //Remove the previous selection
        tipButtons.forEach(btn =>{
            btn.classList.remove("active-tip");
        });

        button.classList.add("active-tip");
        calculateTip();
    });
});

// Personalised percentage
customTip.addEventListener("input", () => {
    selectedTip = Number(customTip.value);
    tipButtons.forEach(button =>{
        button.classList.remove("active-tip");
    });
    calculateTip();
})

resetButton.addEventListener("click", () => {
    billInput.value = "";
    peopleInput.value = "";
    customTip.value = "";

    selectedTip = 0;

    tipButtons.forEach(button => {
        button.classList.remove("active-tip");
    });
    tipResult.textContent = "0,00 €";
    totalResult.textContent = "0,00 €"
})

billInput.addEventListener("input", calculateTip);
peopleInput.addEventListener("input", calculateTip);