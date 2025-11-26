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

// ===========================================
// 3. Enums
// ===========================================

enum Direction {
    Up = 1,
    Down,
    Left,
    Right,
}

enum Status {
    Pending = "PENDING",
    Approved = "APPROVED",
    Rejected = "REJECTED",
}

console.log(Direction.Up);
console.log(Status.Approved);

// ===========================================
// 4. Type Aliases and Interfaces
// ===========================================

// Type alias
type ID = string | number;
type Point = { x: number; y: number };

// Interface
interface User {
    id: ID;
    name: string;
    readonly email: string;
}

interface Admin extends User {
    role: "admin";
}

type APIResponse = { success: true; data: any } | { success: false; error: string };

// ===========================================
// 5. Union and Intersection Types
// ===========================================

// Union
let id: string | number = "abc123";
id = 456;

// Intersection
interface HasName {
    name: string
}

interface HasAge {
    age: number
}

type Person = HasName & HasAge;

// ===========================================
// 6. Functions
// ===========================================

// Function declaration
function add(a: number, b: number): number {
    return a + b;
}

// Function expression
const multiply: (x: number, y: number) => number = (x, y) => x * y;

// Optional и default параметры
function greet(name: string, greeting = "Hello"): string {
    return `${greeting}, ${name}!`;
}

// Rest parameters
function sum(...numbers: number[]): number {
    return numbers.reduce((a, b) => a + b, 0);
}

function format(value: string): string;
function format(value: number): string;
function format(value: string | number): string {
    return typeof value === "number" ? value.toFixed(2) : value.toUpperCase();
}

console.log(format("hello"));
console.log(format(3.14159));

// ===========================================
// 7. Casting
// ===========================================

// as syntax
let someValue: any = "this is a string";
let strLength: number = (someValue as string).length;

// <> syntax (не в .tsx!)
let strLength2 = (<string>someValue).length;

// Non-null assertion
function getLength(input: string | null) {
    return input!.length;
}

// DOM example
const button = document.getElementById("btn") as HTMLButtonElement;
button.disabled = true;

// ===========================================
// 8. Classes
// ===========================================

interface Printable {
    print(): void;
}

abstract class Animal {
    constructor(protected name: string) {
    }

    abstract makeSound(): void;
}

class DogClass extends Animal implements Printable {
    private breed: string;
    static species = "Canis lupus";

    constructor(name: string, breed: string) {
        super(name);
        this.breed = breed;
    }

    makeSound(): void {
        console.log("Woof!");
    }

    print(): void {
        console.log(`Dog: ${this.name}, Breed: ${this.breed}`);
    }

    getName(): string {
        return this.name; // protected доступен
    }
}

const dog = new DogClass("Rex", "German Shepherd");
dog.print();


// ===========================================
// 9. Basic Generics
// ===========================================

// Generic function
function identity<T>(arg: T): T {
    return arg;
}

const num = identity<number>(42);
const str2 = identity("hello");

// Generic interface
interface Box<T> {
    contents: T;
}

const stringBox: Box<string> = {contents: "gift"};

class Stack<T> {
    private items: T[] = [];

    push(item: T) {
        this.items.push(item);
    }

    pop(): T | undefined {
        return this.items.pop();
    }
}

const numberStack = new Stack<number>();
numberStack.push(1);

function logLength<T extends { length: number }>(arg: T): void {
    console.log(arg.length);
}

logLength("hello");
logLength([1, 2, 3]);

// ===========================================
// 10. Basic utility types
// ===========================================

interface UserProfile {
    id: number;
    name: string;
    email?: string;
    role: string;
}

const partialUser: Partial<UserProfile> = {id: 1};

const fullUser: Required<UserProfile> = {
    id: 1,
    name: "John",
    email: "john@example.com",
    role: "user",
};

const readonlyUser: Readonly<UserProfile> = {
    id: 1,
    name: "Alice",
    role: "admin",
};
