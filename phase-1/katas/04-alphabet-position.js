/* Welcome.

In this kata you are required to, given a string, replace every letter with its position in the alphabet.

If anything in the text isn't a letter, ignore it and don't return it.

"a" = 1, "b" = 2, etc.

Example
Input = "The sunset sets at twelve o' clock."
Output = "20 8 5 19 21 14 19 5 20 19 5 20 19 1 20 20 23 5 12 22 5 15 3 12 15 3 11" */

function alphabetPosition(text) {
  const replacedLetters = [];
  const CODE_A = 97;
  const CODE_Z = 122;
  const ALPHABETH_SUBTRACT_POS = 96;
  for (let i = 0; i < text.length; i++) {
    const letterPos = text[i].toLowerCase().charCodeAt(0);
    if (letterPos >= CODE_A && letterPos <= CODE_Z) {
      replacedLetters.push(letterPos - ALPHABETH_SUBTRACT_POS);
    }
  }
  return replacedLetters.join(" ");
}

console.log(alphabetPosition("The sunset sets at twelve o' clock."));
