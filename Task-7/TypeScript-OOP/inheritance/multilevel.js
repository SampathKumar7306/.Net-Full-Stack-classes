"use strict";
// Single Inheritance and Multilevel Inheritance
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    eat() {
        console.log(this.name + " is eating");
    }
}
// Single Inheritance
class Dog extends Animal {
    constructor(name) {
        super(name);
    }
    bark() {
        console.log(this.name + " is barking");
    }
}
// Multilevel Inheritance
class Puppy extends Dog {
    constructor(name) {
        super(name);
    }
    weep() {
        console.log(this.name + " is weeping");
    }
}
// Creating objects
console.log("Single Inheritance:");
let dog = new Dog("Dog");
dog.eat();
dog.bark();
console.log("\nMultilevel Inheritance:");
let puppy = new Puppy("Puppy");
puppy.eat();
puppy.bark();
puppy.weep();
