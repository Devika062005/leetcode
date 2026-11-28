
var defangIPaddr = function(address) {
    let result ="";
    for( let i of address){
        if(i ==="."){
            result += "[.]"
        }else{
           result += i
        }
    }
    return result
};