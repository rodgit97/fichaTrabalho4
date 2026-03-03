class Pessoa{
    constructor(first,last){
        this.firstname=first;
        this.lastname=last;
    }
    greet(){
        console.log("hello " + this.firstname + " " + this.lastname);
    }
}
let joao =new Pessoa("joao","niga");
let maria =new Pessoa("maria","silva");

joao.greet();
maria.greet();

console.log(joao.__proto__ == maria.__proto__);
console.log(maria.__proto__);