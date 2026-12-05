1. nvm means node version manager, which allow us to switch from a node version to another if needed (for project that have differents angular versions therefore require different node version)
2. -u in git -u push origin main do set the upstream between the local branch and the remote one, this needs to be done only once per branch. git push and pull that are done after the first -u push do not need to include the -u part

// 1
let a = [1, 2, 3]; let b = a; b.push(4);
console.log(a);
output: [1, 2, 3 ,4]
// 2
console.log(typeof null, typeof [], typeof undefined);
output: I don't know
// 3
console.log('5' + 3, '5' - 3);
output: 53, null
// 4
console.log(0 == '', null == undefined, null === undefined);
output: false, true, false
// 5 which are falsy? 0, '0', [], '', null, NaN, {}
output: 0
// 6
const r = [1, 2, 3].forEach(n => n \* 2);
console.log(r);
output: [1, 2, 3]
// 7
const add = (x, y) => { x + y };
console.log(add(2, 3));
output: 5
// 8
const user = { name: 'Ana' }; user.name = 'Luis';
console.log(user.name); // and what happens with: user = {};
output: Luis // user is undefined
// 9
const o1 = { a: 1, b: { c: 2 } }; const o2 = { ...o1 };
o2.a = 9; o2.b.c = 9;
console.log(o1.a, o1.b.c);
output: 1, 2
// 10
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j), 0);
output: 3,3,3,3,3,3
// 11 output order?
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');
output: A, D, C, B
// 12
async function f() { return 5; }
console.log(f());
output: 5

QUIZ Redo:
// 1. types
console.log(typeof {}, typeof null, typeof function () {});

OUTPUT: true, false, true

// 2. coercion
console.log('10' + 5, '10' - 5, '10' \* '2');

OUTPUT: 105, 5, 20

// 3. == vs ===
console.log('' == 0, '1' === 1, undefined == null);

OUTPUT: true, true, true;

// 4. falsy: which of these are falsy?
// 'false', 0, -1, '', [], null, undefined, NaN, ' '

OUTPUT: 0, '', null, undefined, NaN

// 5. forEach vs map
const a = [1, 2, 3].map(n => n + 1);
const b = [1, 2, 3].forEach(n => n + 1);
console.log(a, b);

OUTPUT: [2, 3, 4], undefined;

// 6. arrow return
const double1 = n => n _ 2;
const double2 = n => { n _ 2 };
const double3 = n => { return n \* 2 };
console.log(double1(4), double2(4), double3(4));

OUTPUT: 8, undefined, 8

// 7. const
const list = [1, 2];
list.push(3);
console.log(list);
list = [9]; // what happens here?

the console is printed as [1, 2, 3], since list = [9] happens after the console log it doesn't affect the displayed value in the console, even though it is already [9] for next console logs

// 8. shallow copy
const original = { name: 'Ana', tags: ['a'] };
const copy = { ...original };
copy.name = 'Luis';
copy.tags.push('b');
console.log(original.name, original.tags);

OUTPUT: (Ana, ['a']);

// 9. var vs let
for (var x = 0; x < 2; x++) setTimeout(() => console.log('var', x), 0);
for (let y = 0; y < 2; y++) setTimeout(() => console.log('let', y), 0);

OUTPUT:
('var', 0)
('var', 1)
('let', 0)
('let', 1)

// 10. async return
async function getUser() { return 'Jair'; }
const result = getUser();
console.log(result);
// bonus: how would you get the string 'Jair' out of result?

OUTPUT: Jair

Regarding the bonus, I didn't understand this, but if I wanna get the 'Jair' string I just equal result = getUser() and then result already got that value
