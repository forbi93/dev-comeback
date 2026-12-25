What typeof returns: By giving an input of value it gives us the type of this value, i.e., 'text' returns string
== vs ===: == transform the data types before comparing them, meanwhile === directly compares both values
What const allows and what it forbids: const allows to push, but it forbids to reassign a value to it.
Shallow copy with ...: it copies the top-level properties, but share the nested object. So if I push a value to the top-level properties of the new object it won't change the first one, but in nested objects it happens all the way around, if u modify it then it is modified in both variables.
Why var printed 2, 2 and let printed 0, 1: Because var exists even outside its declaration scope, meanwhile let only exists within its declaration scope.
What an async function returns, and how to get the value out (await / .then): It returns a promise, right? The value is retrieved in the 'try' section by returning the promise.
New: "clean data where it comes in" (trim on the input, not the output): Trim on the input is more efficient than in the output, is it always like taht though?

// 12-25-2026 QUIZ
// 1
let message = 'hi';
let message = 'bye';

a variable cannot be assigned twice, so the output is syntaxerror

// 2
let 1user = 'Ana';
let $ = 5, _ = 3;
console.log($ + _);

a variable can contain number within their name but cannot start with a number. Symbols can be used as declared variables, output: 8

// 3
console.log(1 / 0, 'abc' \* 2, NaN + 1);

output: infinity, NaN, NaN

// 4
const name = 'Jair';
console.log(`Hi ${name}`, 'Hi ${name}', "Hi " + name);

output: Hi Jair, Hi ${name}, Hi Jair

// 5
let x;
console.log(x, typeof x, typeof typeof x);
output: undefined, undefined, string

// 6 — no code: when would you name a constant in UPPER_CASE (like COLOR_RED),
// and when in camelCase (like userAge)?
output: COLOR_RED is when there are fixed values for those, for example in a design system. in camelcase for usual variable declaration
