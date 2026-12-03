function getMonthName(num){
    const months = [
        "January", "February", "March", 
        "April", "May", "June",
        "July", "August", "September", 
        "October", "November", "December"
    ]

    if(num > 0 && num <= 12){
        return months[num - 1];
    } else {
        return "Invalid Month";
    }

}

console.log(getMonthName(1));
console.log(getMonthName(12));
console.log(getMonthName(5));
console.log(getMonthName(0));
console.log(getMonthName(13));

module.exports = getMonthName;