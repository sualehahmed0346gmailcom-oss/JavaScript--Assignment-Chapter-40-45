var food = prompt("Enter food: burger, pizza, fries");

switch (food) {
    case "burger":
        alert("Burger Price: Rs. 500");
        break;

    case "pizza":
        alert("Pizza Price: Rs. 1000");
        break;

    case "fries":
        alert("Fries Price: Rs. 200");
        break;

    default:
        alert("Invalid Selection");
}