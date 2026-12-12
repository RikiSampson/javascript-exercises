const reverseString = function(word) {
    reverseWord = "";
    i=word.length-1; 
    while (i>=0) {
        reverseWord += word.charAt(i); 
        i--; 
    }
    return reverseWord; 
};

// Do not edit below this line
module.exports = reverseString;
