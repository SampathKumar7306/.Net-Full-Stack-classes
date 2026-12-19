"use strict";
// Hierarchical Inheritance
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    eat() {
        console.log(this.name + " is eating");
    }
}
// First Child Class
class Dog extends Animal {
    bark() {
        console.log(this.name + " is barking");
    }
}
// Second Child Class
class Cat extends Animal {
    meow() {
        console.log(this.name + " is meowing");
    }
}
// Creating objects
let dog = new Dog("Dog");
let cat = new Cat("Cat");
console.log("Dog Details:");
dog.eat();
dog.bark();
console.log("\nCat Details:");
cat.eat();
cat.meow();
