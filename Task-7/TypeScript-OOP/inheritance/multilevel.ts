
// Single Inheritance and Multilevel Inheritance

class Animal {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    eat(): void {
        console.log(this.name + " is eating");
    }
}

// Single Inheritance
class Dog extends Animal {
    constructor(name: string) {
        super(name);
    }

    bark(): void {
        console.log(this.name + " is barking");
    }
}

// Multilevel Inheritance
class Puppy extends Dog {
    constructor(name: string) {
        super(name);
    }

    weep(): void {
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
