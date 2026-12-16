const palindromes = function (str) {
    const clean = str.replace(/[^a-z0-9]/gi,'').toLowerCase();  
    const reversed = clean.split('').reverse().join(''); 
    return clean === reversed; 
};

// Do not edit below this line
module.exports = palindromes;
