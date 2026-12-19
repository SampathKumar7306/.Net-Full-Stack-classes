
// Hybrid Inheritance

class Animal {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    eat(): void {
        console.log(this.name + " is eating");
    }
}

// Hierarchical Inheritance
class Dog extends Animal {
    bark(): void {
        console.log(this.name + " is barking");
    }
}

class Cat extends Animal {
    meow(): void {
        console.log(this.name + " is meowing");
    }
}

// Interface
interface Pet {
    play(): void;
}

// Combining class inheritance and interface
class Puppy extends Dog implements Pet {

    constructor(name: string) {
        super(name);
    }

    play(): void {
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
