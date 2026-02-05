const mainScreen = document.getElementById("mainScreen")
const ButtonToClick = document.getElementById("ButtonToClick")
let currency = 0;
let oneClick = 1;

//Upgrade number one--------------------------------------------------
let costOne = 10;

const UpgradeOne = document.createElement("button");
UpgradeOne.style.background = "aqua";
UpgradeOne.style.width = "20vh";
UpgradeOne.style.height = "5vh";
UpgradeOne.style.borderRadius = "10px";
UpgradeOne.textContent = "Upgrade click for: " + costOne + "$";

UpgradeOne.onclick = () => {
    if(currency - costOne >= 0)
    {
        oneClick = oneClick * 2;
        UpgradeOne.style.color = "blue";
        UpgradeOne.textContent = "Success!";
        currency = currency - costOne;
        bank.textContent = "You have: " + currency + "$";
        costOne = costOne*2;
        setTimeout(() => {
            UpgradeOne.textContent = "Upgrade click for: " + costOne + "$";
        }, 1000);
    }
    else
    {
        UpgradeOne.textContent = "not enough shekels";
        UpgradeOne.style.background = "red"
        setTimeout(() => {
            UpgradeOne.textContent = "Upgrade click for: " + costOne + "$";
            UpgradeOne.style.background = "aqua"
        }, 1000);
    }
};
//-------------------------------------------------------------------

//Upgrade number two--------------------------------------------------
let costTwo = 100;

const UpgradeTwo = document.createElement("button");
UpgradeTwo.style.background = "orange";
UpgradeTwo.style.width = "20vh";
UpgradeTwo.style.height = "5vh";
UpgradeTwo.style.borderRadius = "10px";
UpgradeTwo.textContent = "Upgrade click for: " + costTwo + "$";

UpgradeTwo.onclick = () => {
    if(currency - costTwo >= 0)
    {
        oneClick = oneClick * 3;
        UpgradeTwo.style.color = "blue";
        UpgradeTwo.textContent = "Success!";
        currency = currency - costTwo;
        bank.textContent = "You have: " + currency + "$";
        costTwo = costTwo*5;
        setTimeout(() => {
            UpgradeTwo.textContent = "Upgrade click for: " + costTwo + "$";
        }, 1000);
    }
    else
    {
        UpgradeTwo.textContent = "not enough shekels";
        UpgradeTwo.style.background = "red"
        setTimeout(() => {
            UpgradeTwo.textContent = "Upgrade click for: " + costTwo + "$";
            UpgradeTwo.style.background = "orange"
        }, 1000);
    }
};
//-------------------------------------------------------------------

const bank = document.createElement("p");
bank.textContent = "You have: " + currency + "$";

ButtonToClick.onclick = () => {
    currency = currency + oneClick;
    console.log(currency);
    bank.textContent = "You have: " + currency + "$";
};



//--------------------------------------
mainScreen.appendChild(UpgradeOne);
mainScreen.appendChild(UpgradeTwo);
mainScreen.appendChild(bank);





