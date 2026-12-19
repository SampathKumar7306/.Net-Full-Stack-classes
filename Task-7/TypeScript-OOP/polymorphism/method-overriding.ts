class Animal {

    sound(): void {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {

    sound(): void {
        console.log("Dog barks");
    }
}

class Cat extends Animal {

    sound(): void {
        console.log("Cat meows");
    }
}

let animal: Animal;

animal = new Dog();
animal.sound();

animal = new Cat();
animal.sound();