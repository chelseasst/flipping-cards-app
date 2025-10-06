export const quizzes = [
    { question: 'What’s the difference between the DOM and HTML ?', answer: 'HTML is static markup text to structure content. DOM is the live, dynamic, representation of the HTML in the browser. Its dynamic objects, that JS can interact with.' },
    { question: 'Primitives Vs Refference ?', answer: 'Primitives - once declared, they cannot be changed, only fully reasigned, they are immutable. They are string, number, boolean, undefined, null. Refference are changeable, and they are stored by refference, many variables can point to one refference in memory. They are array, object, function, date, regex, map, set. ' },
    { question: 'Shallow vs Deep Copy ?', answer: 'Shallow copy copies only the top level elements, all nested are refferenced. Deep copy copies all (top and nested).' },
    { question: 'What is Prototype ?', answer: 'Prototype of an object is either the global object, or the object it inherits a prorotype of. On the prototype there are only methods, no variables.' },
    { question: 'What is Scope ?', answer: 'Where variables and functions are accessible. Each varibale and function has its scope.' },
    { question: 'Whats the difference between var/let/const ?', answer: 'Var is function scoped. Let & const are block scoped.' },
    { question: 'Whats is Hoisting ?', answer: 'The JS engine on interpreting the code, moves all functions and varibles to the top of the file. Functions are fully available, variables are just declared but not ilitialised with value yet. Variables declared with VAR are set to undefined. with LET/CONST throw an error. (better)' },
    { question: 'Whats is TDZ ?', answer: 'Temporary Dead zone is the period between block scoped varibale (let/const) is declared and when its initialised with a value. During which any attepmt to access the variable throws an error.' },

];