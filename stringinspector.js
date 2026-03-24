const mySentence = "CodeTrain is a great place to learn web development.";

console.log("Here are some examples of the includes() method:");

const hasCodeTrain = mySentence.includes("CodeTrain");
console.log(
  `mySentence.includes("CodeTrain") returns ${hasCodeTrain} because the word "CodeTrain" is in the sentence.`,
);

const hasJavaScript = mySentence.includes("JavaScript");
console.log(
  `mySentence.includes("JavaScript") returns ${hasJavaScript} because the word "JavaScript" is not in the sentence.`,
);

const hasLowercaseCT = mySentence.includes("CodeTrain");
console.log(
  `mySentence.includes("CodeTrain") returns ${hasLowercaseCT} because includes is case-sensitive.`,
);

const message = "Welcome to CodeTrain!";

console.log("Here are some examples of the slice() method:");

const platform = message.slice(11, 23);
console.log(`The word "${platform}" was sliced from the message.`);

const greetingWord = message.slice(0, 7);
console.log(`The first word is "${greetingWord}".`);

const endPunctuation = message.slice(-1);
console.log(`The ending punctuation mark is a "${endPunctuation}"`);

console.log(
  `Workshop complete! You now know how to use includes() and slice().`,
);
