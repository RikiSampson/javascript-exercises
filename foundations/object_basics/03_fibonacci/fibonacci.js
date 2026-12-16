const fibonacci = function fib(n) {
    if (!Number.isInteger(n) || n <= 0) {
        return 'OOPS'; 
    } else if (n===1 || n===2){
        return 1; 
    } else {
        return fib(n-1) + fib(n-2); 
    }
};

// Do not edit below this line
module.exports = fibonacci;
