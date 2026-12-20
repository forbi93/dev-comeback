What typeof returns: By giving an input of value it gives us the type of this value, i.e., 'text' returns string
== vs ===: == transform the data types before comparing them, meanwhile === directly compares both values
What const allows and what it forbids: const allows to push, but it forbids to reassign a value to it.
Shallow copy with ...: it copies the top-level properties, but share the nested object. So if I push a value to the top-level properties of the new object it won't change the first one, but in nested objects it happens all the way around, if u modify it then it is modified in both variables.
Why var printed 2, 2 and let printed 0, 1: Because var exists even outside its declaration scope, meanwhile let only exists within its declaration scope.
What an async function returns, and how to get the value out (await / .then): It returns a promise, right? The value is retrieved in the 'try' section by returning the promise.
New: "clean data where it comes in" (trim on the input, not the output): Trim on the input is more efficient than in the output, is it always like taht though?
