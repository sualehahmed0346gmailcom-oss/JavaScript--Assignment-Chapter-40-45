var total = 0;
var summary = "";
var choice;

while (choice !== "done") {

    choice = prompt(
        "Restaurant Menu:\n" +
        "1. Burger = Rs. 500\n" +
        "2. Pizza = Rs. 1000\n" +
        "3. Fries = Rs. 200\n" +
        "Type done to finish"
    );

    switch (choice) {

        case "1":
            total = total + 500;
            summary = summary + "Burger - Rs. 500\n";
            break;

        case "2":
            total = total + 1000;
            summary = summary + "Pizza - Rs. 1000\n";
            break;

        case "3":
            total = total + 200;
            summary = summary + "Fries - Rs. 200\n";
            break;

        case "done":
            break;

        default:
            alert("Invalid Selection");
    }
}

alert(
    "Your Order:\n" +
    summary +
    "\nTotal Bill: Rs. " + total
);