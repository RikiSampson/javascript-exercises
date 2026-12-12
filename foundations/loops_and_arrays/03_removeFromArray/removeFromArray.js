const removeFromArray = function(array, ...theArgs) {
    function isInTheArgs(num) {
        for (arg of theArgs) {
            if (num === arg) {
                return false; 
            }
        }
        return true; 
        //console.log("checked"+num); 
    }
    return array.filter(isInTheArgs); 
};

// Do not edit below this line
module.exports = removeFromArray;
