// The kata describes exactly how the message is built. Fill in the blanks:
// A message is a list of words separated by three spaces. Each word is a list of letters separated by one space.
// Quick string method cuts a string wherever a separator appears? I think split() method

const textToMorse = {
  A: ".-",
  B: "-...",
  C: "-.-.",
  D: "-..",
  E: ".",
  F: "..-.",
  G: "--.",
  H: "....",
  I: "..",
  J: ".---",
  K: "-.-",
  L: ".-..",
  M: "--",
  N: "-.",
  O: "---",
  P: ".--.",
  Q: "--.-",
  R: ".-.",
  S: "...",
  T: "-",
  U: "..-",
  V: "...-",
  W: ".--",
  X: "-..-",
  Y: "-.--",
  Z: "--..",
  0: "-----",
  1: ".----",
  2: "..---",
  3: "...--",
  4: "....-",
  5: ".....",
  6: "-....",
  7: "--...",
  8: "---..",
  9: "----.",
  ".": ".-.-.-",
  ",": "--..--",
  "?": "..--..",
  "'": ".----.",
  "!": "-.-.--",
  "/": "-..-.",
  "(": "-.--.",
  ")": "-.--.-",
  "&": ".-...",
  ":": "---...",
  ";": "-.-.-.",
  "=": "-...-",
  "+": ".-.-.",
  "-": "-....-",
  _: "..--.-",
  '"': ".-..-.",
  $: "...-..-",
  "@": ".--.-.",
};

const morseToText = {
  // Letras
  ".-": "A",
  "-...": "B",
  "-.-.": "C",
  "-..": "D",
  ".": "E",
  "..-.": "F",
  "--.": "G",
  "....": "H",
  "..": "I",
  ".---": "J",
  "-.-": "K",
  ".-..": "L",
  "--": "M",
  "-.": "N",
  "---": "O",
  ".--.": "P",
  "--.-": "Q",
  ".-.": "R",
  "...": "S",
  "-": "T",
  "..-": "U",
  "...-": "V",
  ".--": "W",
  "-..-": "X",
  "-.--": "Y",
  "--..": "Z",
  // Números
  "-----": "0",
  ".----": "1",
  "..---": "2",
  "...--": "3",
  "....-": "4",
  ".....": "5",
  "-....": "6",
  "--...": "7",
  "---..": "8",
  "----.": "9",
  // Puntuación común
  ".-.-.-": ".",
  "--..--": ",",
  "..--..": "?",
  ".----.": "'",
  "-.-.--": "!",
  "-..-.": "/",
  "-.--.": "(",
  "-.--.-": ")",
  ".-...": "&",
  "---...": ":",
  "-.-.-.": ";",
  "-...-": "=",
  ".-.-.": "+",
  "-....-": "-",
  "..--.-": "_",
  ".-..-.": '"',
  "...-..-": "$",
  ".--.-.": "@",
};

/* decodeMorse = function(morseCode){
  // you can use the preloaded MORSE_CODE:
  // let letter = MORSE_CODE[morse]

  // Your code here

  console.log(morseCode.trim(), "trimmed");

  const slicedCode = [];
  let letter = "";
  let hasPreviousEmpty = {a: false, b:0};
  const trimmedMorseCode = morseCode.trim()

  for(let i=0; i < trimmedMorseCode.length; i++) {
    if(trimmedMorseCode[i] != " ") {
      if(hasPreviousEmpty.a === true && hasPreviousEmpty.b === 1) {
        let value = MORSE_CODE[letter];
        slicedCode.push(value);
        hasPreviousEmpty.a = false;
        hasPreviousEmpty.b = 0;
        letter = "";
      } else if(hasPreviousEmpty.a === true && hasPreviousEmpty.b === 3) {
        console.log("two", letter);
        let value = MORSE_CODE[letter];
        slicedCode.push(value);
        slicedCode.push(" ");
        hasPreviousEmpty.a = false;
        hasPreviousEmpty.b = 0;
        letter = "";
      }
      letter += trimmedMorseCode[i];
      hasPreviousEmpty.a = false;
      if(i === trimmedMorseCode.length - 1) {
        let value = MORSE_CODE[letter];
        slicedCode.push(value);
      }
    } else {
      hasPreviousEmpty.a = true;
      hasPreviousEmpty.b += 1;
    }
  }
  console.log("after the loop, letter is:", letter);
  console.log(slicedCode.join(""));
  return slicedCode.join("");

} */

function morseCodeDecoder(morseCode) {
  let morseCodeToText = morseCode
    .trim()
    .split("   ")
    .map((value) => value.split(" "))
    .map((value) => value.map((value) => morseToText[value]))
    .map((value) => value.join(""))
    .join(" ");
  console.log(morseCodeToText, "morse");
  return morseCodeToText;
}

morseCodeDecoder("  .... --- .-.. .-   .- -- .. --. ---    ");
