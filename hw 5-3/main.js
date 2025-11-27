// Задание 1
const user = {
  id: 1,
  name: 'Айнура',
  age: 22,
  city: 'Bishkek',
  skills: ['JS', 'HTML', 'CSS'],
};
const numbers = [10, 20, 30, 40, 50];

// Задание 2
const { name: username, age, city, skills, isAdmin = false } = user;

console.log(username); 
console.log(age);    
console.log(city);    
console.log(skills);   
console.log(isAdmin); 

// Задание 3
const { name, ...restUser } = user;

console.log(name);
console.log(restUser);

// Задание 4
const [first, second, ...others] = numbers;

console.log(first);  
console.log(second); 
console.log(others);  

// Задание 5
const updatedUser = {
  ...user,
  city: 'Osh',
  status: 'active',
};

console.log(updatedUser);

// Задание 6
function sumAll(...nums) {
  return nums.reduce((sum, n) => sum + n, 0);
}

console.log(sumAll(1, 2, 3));          
console.log(sumAll(5, 10, 15, 20)); 

// Задание 7
const a = [1, 2, 3];
const b = [4, 5];
const c = [6, 7, 8];

const allNumbers = [...a, ...b, ...c];

console.log(allNumbers);  

// Задание 8
function printUser({ name, age, city }) {
  console.log(`Имя: ${name}, Возраст: ${age}, Город: ${city}`);
}

const person = {
  name: 'Timur',
  age: 25,
  city: 'Bishkek',
};

printUser(person);

// Задание 9
function updateProduct(product, changes) {
  return {
    ...product,
    ...changes,
  };
}

const product = {
  id: 1,
  title: 'iPhone',
  price: 500,
  currency: 'USD',
};

const changes = {
  price: 450,
  currency: 'EUR',
};

const updated = updateProduct(product, changes);

console.log(updated);
