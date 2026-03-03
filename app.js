//1
//a
let andre={
    name:"andre",
    age:23,
    gender:"male",

}
//a
let str=JSON.stringify(andre);
console.log(str);
console.log(andre);

let newstr='{"name":"andre esteves","age":27,"gender":"m"}'
console.log(newstr)

joana =JSON.parse(newstr);
console.log(newstr);
console.log(joana);