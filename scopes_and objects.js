// TODO: Create a global variable called globalCount
let globalcount = {}

// TODO: Create a function that demonstrates local scope
function hairtypes(type, length, colour, density, hairstyle) {
  return {
    type: "wavy",
    length: "medium",
    colour: "green",
    density: "thin",
    hairstyle: "wolfcut",
  };
}
console.log(hairtypes())
// TODO: Create a function that tries to modify both variables
function modify(globalcount, hairtypes) {
  globalcount = 12,
  hairtypes.colour = "black"
  return globalcount, hairtypes
}
console.log(modify(globalcount, hairtypes))
// TODO: Create a Student constructor function
function studentConstructor(name, age, year, major) {
  this.name = name;
  this.age = age;
  this.year = year;
  this.major = major;
}
console.log(studentConstructor)
// TODO: Create several student instances
const student1 = new studentConstructor("suzy", 23, "2009", "Data Analytics");
const student2 = new studentConstructor("kauthar", 25, "2016", "Business Science");
// TODO: Create an object literal with nested properties

