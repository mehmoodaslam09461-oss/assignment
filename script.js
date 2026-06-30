function calculateBill() {

    let units = Number(document.getElementById("units").value);

    let bill = 0;

    if (units <= 100) {
        bill = units * 15;
    }
    else if (units <= 200) {
        bill = units * 20;
    }
    else {
        bill = units * 30;
    }

    document.getElementById("result").innerHTML =
        "Your Electricity Bill is: Rs. " + bill;
}