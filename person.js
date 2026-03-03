function Person(firstName, LastName) {
  this.firstName = firstName;
  this.LastName = LastName;
}

Person.prototype.greet = () => {
  console.log(`hello ${this.firstName} ${this.LastName}`);
};

joao = new Person("joao", "martim");
francisco = new Person("francisco", "mota");
//e
Person.prototype.age = 30;
//g
joao.greet();
francisco.greet();

console.log(joao);

console.log(joao.age);
console.log(francisco.age);

joao.age= 25;
console.log(joao.age);
console.log(francisco.age);


//h
Person.prototype.greet = () => {
  console.log(`hello ${this.firstName} ${this.LastName}`);
};

joao.greet();
francisco.greet();

console.log(joao.__proto__);
console.log(francisco.__proto__);

