let userPIN = "1234";
let balance = 5000;
let attempts = 0;

let enteredPIN = prompt("Enter your PIN:");

while (enteredPIN !== userPIN) {
    attempts++;

    if (attempts === 3) {
        alert("Account Locked!");
        break;
    }

    enteredPIN = prompt("Wrong PIN! Try Again:");
}

if (attempts < 3) {

    let operation = prompt(
        "Choose Operation:\n1- Withdraw\n2- Deposit\n3- Check Balance\n4- Change PIN"
    );

    switch (operation) {

        case "1":
            let withdraw = Number(prompt("Enter amount:"));

            if (withdraw > balance) {
                alert("Error: Insufficient Balance");
            } else {
                balance -= withdraw;
                alert("Withdraw Successful\nBalance = " + balance);
            }
            break;

        case "2":
            let deposit = Number(prompt("Enter amount:"));

            if (deposit > 0) {
                balance += deposit;
                alert("Deposit Successful\nBalance = " + balance);
            } else {
                alert("Invalid Deposit Amount");
            }
            break;

        case "3":
            alert("Current Balance = " + balance);
            break;

        case "4":
            let newPIN = prompt("Enter New 4-digit PIN:");

            if (newPIN.length === 4 && !isNaN(newPIN)) {
                userPIN = newPIN;
                alert("PIN Changed Successfully");
            } else {
                alert("PIN Must Be Exactly 4 Digits");
            }
            break;

        default:
            alert("Invalid Operation");
    }
}