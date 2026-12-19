"use strict";
// Hybrid Inheritance
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    eat() {
        console.log(this.name + " is eating");
    }
}
// Hierarchical Inheritance
class Dog extends Animal {
    bark() {
        console.log(this.name + " is barking");
    }
}
class Cat extends Animal {
    meow() {
        console.log(this.name + " is meowing");
    }
}
// Combining class inheritance and interface
class Puppy extends Dog {
    constructor(name) {
        super(name);
    }
    play() {
        console.log(this.name + " is playing");
    }
}
// Creating objects
let dog = new Dog("Dog");
let cat = new Cat("Cat");
let puppy = new Puppy("Puppy");
console.log("Dog:");
dog.eat();
dog.bark();
console.log("\nCat:");
cat.eat();
cat.meow();
console.log("\nPuppy:");
puppy.eat();
puppy.bark();
puppy.play();
