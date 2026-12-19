
// Hierarchical Inheritance

class Animal {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    eat(): void {
        console.log(this.name + " is eating");
    }
}

// First Child Class
class Dog extends Animal {
    bark(): void {
        console.log(this.name + " is barking");
    }
}

// Second Child Class
class Cat extends Animal {
    meow(): void {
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
