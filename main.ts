// ===========================================
// 1. Data Types
// ===========================================

// Primitive types (number, string, boolean)
const value: number = 2;
const str: string = "Some text";
const isTrue: boolean = true;

// Object types (objects, arrays, tuples)
const Obj: { name: string; value: number } = {name: "Mike", value: 19};
const coords: [number, number] = [10, 20];

// Special types (any, unknown, never, void)
function error(msg: string): never {
    throw new Error(msg);
}

function log(): void {
    console.log("Hi");
}

let data: any = 5;
data = "string";

function fetchData() {
    // some query
}

let apiResponse: unknown = fetchData();
if (typeof apiResponse === "object" && apiResponse !== null) {

}

// ===========================================
// 2. Narrowing
// ===========================================

// typeof type guards
function isNumber(value: number | string): boolean {
    return typeof value === "number";
}

// in operator narrowing
type Fish = { swim: () => void };
type Bird = { fly: () => void };

function move(animal: Fish | Bird) {
    if ("swim" in animal) {
        animal.swim();
    } else {
        animal.fly();
    }
}

// instanceof narrowing
function logDate(date: Date | string) {
    if (date instanceof Date) {
        console.log(date.toUTCString());
    } else {
        console.log(new Date(date).toUTCString());
    }
}

class Cat {
    meow() {
        console.log("Meow");
    }
}

class Dog {
    bark() {
        console.log("Woof");
    }
}

// Type predicates
function isCat(animal: Cat | Dog): animal is Cat {
    return (animal as Cat).meow !== undefined;
}

// Discriminated union
type Circle = { kind: "circle"; radius: number };
type Square = { kind: "square"; side: number };

type Shape = Circle | Square;

function getArea(shape: Shape): number {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
        case "square":
            return shape.side ** 2;
    }
}
