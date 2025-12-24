/* =====================================================
   Chapter 14: Nested if Statements
===================================================== */

var x = 5;
var y = 5;
var a = 2;
var b = 3;
var c = 10;
var d = 10;

var g = "";
var e = "";
var h = "H assigned";
var f = "F assigned";

if (c === d) {
    if (x === y) {
        g = h;
    } else if (a === b) {
        g = h;
    } else {
        e = f;
    }
} else {
    e = f;
}

alert(
    "Chapter 14 Output\n" +
    document.write("g = " + (g || "not assigned") + "\n" +"e = " + (e || "not assigned"))
);


/* =====================================================
   Chapter 15: Arrays
===================================================== */

var cities = [
    "Atlanta",
    "Baltimore",
    "Chicago",
    "Denver",
    "Los Angeles",
    "Seattle"
];

alert(
    "Chapter 15 Output\n" +
    "Welcome to " + cities[3]
);


/* =====================================================
   Chapter 16: Arrays – Adding & Removing Elements
===================================================== */

var pets = [];

pets[0] = "dog";
pets[1] = "cat";
pets[2] = "bird";

pets.push("fish", "gerbil");
pets.pop();

alert(
    "Chapter 16 Output\n" +
    "Pets array:\n" +
    pets.join(", ")
);


/* =====================================================
   Chapter 17: Arrays – Remove, Insert, Extract
===================================================== */

var animals = ["dog", "cat", "goat", "bug", "fox"];

// remove first element
animals.shift();

// add at beginning
animals.unshift("fish", "ferret");

// insert and remove
animals.splice(2, 2, "cow", "duck", "camel");

// copy elements
var slicedAnimals = animals.slice(1, 4);

alert(
    "Chapter 17 Output\n" +
    "Final array:\n" + animals.join(", ") +
    "\n\nSliced array:\n" + slicedAnimals.join(", ")
);