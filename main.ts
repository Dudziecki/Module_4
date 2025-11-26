/*
    Exercise:
    Implement swap which receives 2 persons and returns them in
    the reverse order. The function itself is already
    there, actually. We just need to provide it with proper types.
    Also this function shouldn't necessarily be limited to just
    Person types, lets type it so that it works with any two types
    specified.
*/

interface User {
    type: 'user';
    name: string;
    age: number;
    occupation: string;
}

interface Admin {
    type: 'admin';
    name: string;
    age: number;
    role: string;
}

function logUser(user: User) {
    const pos = users.indexOf(user) + 1;
    console.log(` - #${pos} User: ${user.name}, ${user.age}, ${user.occupation}`);
}

function logAdmin(admin: Admin) {
    const pos = admins.indexOf(admin) + 1;
    console.log(` - #${pos} Admin: ${admin.name}, ${admin.age}, ${admin.role}`);
}

const admins: Admin[] = [
    {
        type: 'admin',
        name: 'Will Bruces',
        age: 30,
        role: 'Overseer'
    },
    {
        type: 'admin',
        name: 'Steve',
        age: 40,
        role: 'Steve'
    }
];

const users: User[] = [
    {
        type: 'user',
        name: 'Moses',
        age: 70,
        occupation: 'Desert guide'
    },
    {
        type: 'user',
        name: 'Superman',
        age: 28,
        occupation: 'Ordinary person'
    }
];

export function swap<T, V>(v1: T, v2: V): [V, T] {
    return [v2, v1];
}

/*
    Exercise:
    Define type PowerUser which should have all fields
    from both User and Admin (except for type),
    and also have type 'powerUser' without duplicating
    all the fields in the code.
*/

interface User {
    type: 'user';
    name: string;
    age: number;
    occupation: string;
}

interface Admin {
    type: 'admin';
    name: string;
    age: number;
    role: string;
}

type PowerUser = Omit<User, 'type'> & Omit<Admin, 'type'> & {
    type: 'powerUser';
};

export type Person = User | Admin | PowerUser;

export const persons: Person[] = [
    {type: 'user', name: 'Max Mustermann', age: 25, occupation: 'Chimney sweep'},
    {type: 'admin', name: 'Jane Doe', age: 32, role: 'Administrator'},
    {type: 'user', name: 'Kate Müller', age: 23, occupation: 'Astronaut'},
    {type: 'admin', name: 'Bruce Willis', age: 64, role: 'World saver'},
    {
        type: 'powerUser',
        name: 'Nikki Stone',
        age: 45,
        role: 'Moderator',
        occupation: 'Cat groomer'
    }
];

function isAdmin(person: Person): person is Admin {
    return person.type === 'admin';
}

function isUser(person: Person): person is User {
    return person.type === 'user';
}

function isPowerUser(person: Person): person is PowerUser {
    return person.type === 'powerUser';
}

export function logPerson(person: Person) {
    let additionalInformation: string = '';
    if (isAdmin(person)) {
        additionalInformation = person.role;
    }
    if (isUser(person)) {
        additionalInformation = person.occupation;
    }
    if (isPowerUser(person)) {
        additionalInformation = `${person.role}, ${person.occupation}`;
    }
    console.log(`${person.name}, ${person.age}, ${additionalInformation}`);
}

console.log('Admins:');
persons.filter(isAdmin).forEach(logPerson);

console.log();

/*
    Exercise:
    Remove UsersApiResponse and AdminsApiResponse types
    and use generic type ApiResponse in order to specify API
    response formats for each of the functions.
*/

interface User {
    type: 'user';
    name: string;
    age: number;
    occupation: string;
}

interface Admin {
    type: 'admin';
    name: string;
    age: number;
    role: string;
}

type Person = User | Admin;

const admins: Admin[] = [
    {type: 'admin', name: 'Jane Doe', age: 32, role: 'Administrator'},
    {type: 'admin', name: 'Bruce Willis', age: 64, role: 'World saver'}
];

const users: User[] = [
    {type: 'user', name: 'Max Mustermann', age: 25, occupation: 'Chimney sweep'},
    {type: 'user', name: 'Kate Müller', age: 23, occupation: 'Astronaut'}
];

export type ApiResponse<T> =
    {
        status: 'success';
        data: T;
    } |
    {
        status: 'error';
        error: string;
    };

export function requestAdmins(callback: (response: ApiResponse<Admin[]>) => void) {
    callback({
        status: 'success',
        data: admins
    });
}

export function requestUsers(callback: (response: ApiResponse<User[]>) => void) {
    callback({
        status: 'success',
        data: users
    });
}

export function requestCurrentServerTime(callback: (response: ApiResponse<number>) => void) {
    callback({
        status: 'success',
        data: Date.now()
    });
}

export function requestCoffeeMachineQueueLength(callback: (response: ApiResponse<number>) => void) {
    callback({
        status: 'error',
        error: 'Numeric value has exceeded Number.MAX_SAFE_INTEGER.'
    });
}

function logPerson(person: Person) {
    console.log(
        ` - ${person.name}, ${person.age}, ${person.type === 'admin' ? person.role : person.occupation}`
    );
}

function startTheApp(callback: (error: Error | null) => void) {
    requestAdmins((adminsResponse) => {
        console.log('Admins:');
        if (adminsResponse.status === 'success') {
            adminsResponse.data.forEach(logPerson);
        } else {
            return callback(new Error(adminsResponse.error));
        }

        console.log();

        requestUsers((usersResponse) => {
            console.log('Users:');
            if (usersResponse.status === 'success') {
                usersResponse.data.forEach(logPerson);
            } else {
                return callback(new Error(usersResponse.error));
            }

            console.log();

            requestCurrentServerTime((serverTimeResponse) => {
                console.log('Server time:');
                if (serverTimeResponse.status === 'success') {
                    console.log(`   ${new Date(serverTimeResponse.data).toLocaleString()}`);
                } else {
                    return callback(new Error(serverTimeResponse.error));
                }

                console.log();

                requestCoffeeMachineQueueLength((coffeeMachineQueueLengthResponse) => {
                    console.log('Coffee machine queue length:');
                    if (coffeeMachineQueueLengthResponse.status === 'success') {
                        console.log(`   ${coffeeMachineQueueLengthResponse.data}`);
                    } else {
                        return callback(new Error(coffeeMachineQueueLengthResponse.error));
                    }

                    callback(null);
                });
            });
        });
    });
}

startTheApp((e: Error | null) => {
    console.log();
    if (e) {
        console.log(`Error: "${e.message}", but it's fine, sometimes errors are inevitable.`)
    } else {
        console.log('Success!');
    }
});

/*
    Exercise:
    We don't want to reimplement all the data-requesting
    functions. Let's decorate the old callback-based
    functions with the new Promise-compatible result.
    The final function should return a Promise which
    would resolve with the final data directly
    (i.e. users or admins) or would reject with an error
    (or type Error).
    The function should be named promisify.

    Higher difficulty bonus exercise:
    Create a function promisifyAll which accepts an object
    with functions and returns a new object where each of
    the function is promisified.
    Rewrite api creation accordingly:
    const api = promisifyAll(oldApi);
 */

interface User {
    type: 'user';
    name: string;
    age: number;
    occupation: string;
}

interface Admin {
    type: 'admin';
    name: string;
    age: number;
    role: string;
}

type Person = User | Admin;

const admins: Admin[] = [
    {type: 'admin', name: 'Jane Doe', age: 32, role: 'Administrator'},
    {type: 'admin', name: 'Bruce Willis', age: 64, role: 'World saver'}
];

const users: User[] = [
    {type: 'user', name: 'Max Mustermann', age: 25, occupation: 'Chimney sweep'},
    {type: 'user', name: 'Kate Müller', age: 23, occupation: 'Astronaut'}
];

export type ApiResponse<T> = (
    {
        status: 'success';
        data: T;
    } |
    {
        status: 'error';
        error: string;
    }
    );

export function promisify<T>(fn: (callback: (response: ApiResponse<T>) => void) => void): () => Promise<T> {
    return (): Promise<T> => {
        return new Promise((resolve, reject) => {
            fn((response) => {
                if (response.status === 'success') {
                    resolve(response.data);
                } else {
                    reject(new Error(response.error));
                }
            });
        });
    };
}

export function promisifyAll(obj: any): any {
    const result: any = {};

    for (const key in obj) {
        if (typeof obj[key] === 'function') {
            result[key] = promisify(obj[key]);
        }
    }

    return result;
}

export const api = promisifyAll(oldApi);

/*
    Exercise:
    Check str-utils module implementation at:
    node_modules/str-utils/index.js
    node_modules/str-utils/README.md
    Provide type declaration for that module in:
    declarations/str-utils/index.d.ts
    Try to avoid duplicates of type declarations,
    use type aliases.
*/

declare module 'str-utils' {
    export function strReverse(value: string): string;

    export function strToLower(value: string): string;

    export function strToUpper(value: string): string;

    export function strRandomize(value: string): string;

    export function strInvertCase(value: string): string;
}

/*
    Exercise:
    Check stats module implementation at:
    node_modules/stats/index.js
    node_modules/stats/README.md
    Provide type declaration for that module in:
    declarations/stats/index.d.ts
*/

declare module 'stats' {
    type Comparator<T> = (a: T, b: T) => number;
    type GetValue<T> = (item: T) => number;

    export function getMaxIndex<T>(input: T[], comparator: Comparator<T>): number;

    export function getMaxElement<T>(input: T[], comparator: Comparator<T>): T | null;

    export function getMinIndex<T>(input: T[], comparator: Comparator<T>): number;

    export function getMinElement<T>(input: T[], comparator: Comparator<T>): T | null;

    export function getMedianIndex<T>(input: T[], comparator: Comparator<T>): number;

    export function getMedianElement<T>(input: T[], comparator: Comparator<T>): T | null;

    export function getAverageValue<T>(input: T[], getValue: GetValue<T>): number | null;
}
/*
    Exercise:
    Check date-wizard module implementation at:
    node_modules/date-wizard/index.js
    node_modules/date-wizard/index.d.ts
    Extend type declaration of that module in:
    module-augmentations/date-wizard/index.d.ts
*/

declare module 'date-wizard' {
    interface DateDetails {
        year: number;
        month: number;
        date: number;
        hours: number;
        minutes: number;
        seconds: number;
    }

    function pad(s: number): string;
}

/*
    Exercise:
    Provide proper typing for the specified functions.
*/

function toFunctional<T extends Function>(func: T): Function {
    const fullArgCount = func.length;

    function createSubFunction(curriedArgs: unknown[]) {
        return function (this: unknown) {
            const newCurriedArguments = curriedArgs.concat(Array.from(arguments));

            if (newCurriedArguments.length > fullArgCount) {
                throw new Error('Too many arguments');
            }

            if (newCurriedArguments.length === fullArgCount) {
                return func.apply(this, newCurriedArguments);
            }

            return createSubFunction(newCurriedArguments);
        };
    }

    return createSubFunction([]);
}

interface MapperFunc<I, O> {
    (): MapperFunc<I, O>;

    (input: I[]): O[];
}

interface MapFunc {
    (): MapFunc;

    <I, O>(mapper: (item: I) => O): MapperFunc<I, O>;

    <I, O>(mapper: (item: I) => O, input: I[]): O[];
}

export const map = toFunctional(<I, O>(mapper: (item: I) => O, input: I[]) => input.map(mapper)) as MapFunc;

interface FiltererFunc<I> {
    (): FiltererFunc<I>;

    (input: I[]): I[];
}

interface FilterFunc {
    (): FilterFunc;

    <I>(filterer: (item: I) => boolean): FiltererFunc<I>;

    <I>(filterer: (item: I) => boolean, input: I[]): I[];
}

export const filter = toFunctional(<I>(filterer: (item: I) => boolean, input: I[]) => input.filter(filterer)) as FilterFunc;

interface ReducerInitialFunc<I, O> {
    (): ReducerInitialFunc<I, O>;

    (input: I[]): O;
}

interface ReducerFunc<I, O> {
    (): ReducerFunc<I, O>;

    (initialValue: O): ReducerInitialFunc<I, O>;

    (initialValue: O, input: I[]): O;
}

interface ReduceFunc {
    (): ReduceFunc;

    <I, O>(reducer: (acc: O, item: I) => O): ReducerFunc<I, O>;

    <I, O>(reducer: (acc: O, item: I) => O, initialValue: O): ReducerInitialFunc<I, O>;

    <I, O>(reducer: (acc: O, item: I) => O, initialValue: O, input: I[]): O;
}

export const reduce = toFunctional(
    <I, O>(reducer: (acc: O, item: I) => O, initialValue: O, input: I[]) => input.reduce(reducer, initialValue)
) as ReduceFunc;

interface ArithmeticArgFunc {
    (): ArithmeticArgFunc;

    (b: number): number;
}

interface ArithmeticFunc {
    (): ArithmeticFunc;

    (a: number): ArithmeticArgFunc;

    (a: number, b: number): number;
}

export const add = toFunctional((a: number, b: number) => a + b) as ArithmeticFunc;

export const subtract = toFunctional((a: number, b: number) => a - b) as ArithmeticFunc;

interface PropNameFunc<K extends string> {
    (): PropNameFunc<K>;

    <O extends { [key in K]: O[K] }>(obj: O): O[K];
}

interface PropFunc {
    (): PropFunc;

    <K extends string>(propName: K): PropNameFunc<K>;

    <O, K extends keyof O>(propName: K, obj: O): O[K];
}

export const prop = toFunctional(<O, K extends keyof O>(propName: K, obj: O): O[K] => obj[propName]) as PropFunc;

type F<A extends unknown[], R> = (...args: A) => R;
type TR<I, O> = (arg: I) => O;

interface PipeFunc {
    (): PipeFunc;

    <A1 extends unknown[], R1>(f: F<A1, R1>): (...args: A1) => R1;

    <A1 extends unknown[], R1, R2>(f: F<A1, R1>, tr1: TR<R1, R2>): (...args: A1) => R2;

    <A1 extends unknown[], R1, R2, R3>(f: F<A1, R1>, tr1: TR<R1, R2>, tr2: TR<R2, R3>): (...args: A1) => R3;

    <A1 extends unknown[], R1, R2, R3, R4>(
        f: F<A1, R1>, tr1: TR<R1, R2>, tr2: TR<R2, R3>, tr3: TR<R3, R4>
    ): (...args: A1) => R4;

    <A1 extends unknown[], R1, R2, R3, R4, R5>(
        f: F<A1, R1>, tr1: TR<R1, R2>, tr2: TR<R2, R3>, tr3: TR<R3, R4>, tr4: TR<R4, R5>
    ): (...args: A1) => R5;
}

export const pipe: PipeFunc = function (...functions: Function[]) {
    if (functions.length === 0) {
        return pipe;
    }

    return function subFunction(...args: any[]) {
        let nextArguments = args;
        let result: any;

        for (const func of functions) {
            result = func(...nextArguments);
            nextArguments = [result];
        }

        return result;
    };
} as PipeFunc;

/*
    Exercise:
    Here is a library which helps manipulating objects.
    We tried to write type annotations and we failed.
    Please help!
*/

export class ObjectManipulator<T> {

    constructor(protected obj: T) {
    }

    public set<K extends string, V>(key: K, value: V): ObjectManipulator<T & Record<K, V>> {
        return new ObjectManipulator({...this.obj, [key]: value} as T & Record<K, V>);
    }

    public get<K extends keyof T>(key: K): T[K] {
        return this.obj[key];
    }

    public delete<K extends keyof T>(key: K): ObjectManipulator<Omit<T, K>> {
        const newObj = {...this.obj};
        delete newObj[key];
        return new ObjectManipulator(newObj as Omit<T, K>);
    }

    public getObject(): T {
        return this.obj;
    }
}