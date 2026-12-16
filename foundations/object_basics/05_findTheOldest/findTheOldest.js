const findTheOldest = function(people) {
    return people.sort((a,b) => {
        let aEndDate; 
        let bEndDate; 
        if (!a.yearOfDeath){
            aEndDate = new Date().getFullYear(); 
        } else {
            aEndDate = a.yearOfDeath; 
        }
        if (!b.yearOfDeath){
            bEndDate = new Date().getFullYear(); 
        } else {
            bEndDate = b.yearOfDeath; 
        }
        return (aEndDate - a.yearOfBirth) - (bEndDate - b.yearOfBirth)>=0 ? -1 : 1; 
    })[0]; 
};

// Do not edit below this line
module.exports = findTheOldest;
