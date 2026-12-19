interface Father {
    fatherSkill(): void;
}

interface Mother {
    motherSkill(): void;
}

class Child implements Father, Mother {

    fatherSkill(): void {
        console.log("Father knows driving");
    }

    motherSkill(): void {
        console.log("Mother knows cooking");
    }
}

let child = new Child();

child.fatherSkill();
child.motherSkill();