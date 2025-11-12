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

let data: any = 5; data = "string";

function fetchData(){
    // some query
}

let apiResponse: unknown = fetchData();
if (typeof apiResponse === "object" && apiResponse !== null) {

}

// ===========================================
// 2. Narrowing
// ===========================================

function isNumber(value: number | string): boolean {
    return typeof value === "number";
}

type Fish = { swim: () => void };
type Bird = { fly: () => void };
function move(animal: Fish | Bird) {
    if ("swim" in animal) { animal.swim(); } // Fish
    else { animal.fly(); } // Bird
}

function logDate(date: Date | string) {
    if (date instanceof Date) { console.log(date.toUTCString()); }
    else { console.log(new Date(date).toUTCString()); }
}
