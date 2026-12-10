const name="Code Bless You";
const luckNumber=7;
function add(a,b){
    return a+b;
}

function subtract(a,b){
    return a-b;
}
// module.exports.addNumbers=add;
// module.exports.subtractNum=subtract;
// module.exports.name=name;
// module.exports.luckNumber=luckNumber;

module.exports={
    add:add,
    subtract:subtract,
    name:name,
    // luckNumber:luckNumber
}
console.log(module);