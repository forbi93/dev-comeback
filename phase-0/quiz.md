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
