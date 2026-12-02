
let students = [
    { name: "Alex", age: 13, grade: 2 },
    { name: "Max", age: 14, grade: 4 },
    { name: "David", age: 13, grade: 1 },
    { name: "Daniel", age: 15, grade: 3 },
    { name: "Tom", age: 14, grade: 5 }
];

function showStudents(){
    for(let i = 0; i < students.length; i++){
      console.log(students[i])  
    }
}
showStudents(students)

console.log('===================================')

function FindStudent(name){
    for(let i = 0; i < students.length; i++){
        if(students[i].name === name){
            console.log(students[i])
        }
    }
}
FindStudent()
console.log(students)

console.log('===================================')

function bestStudent(grade){
    for(let i = 0; i < students.length; i++){
     if(students[i].grade === grade){
        console.log(students[i])
     }
    }
}
bestStudent(1)

console.log('===================================')

// with AI
function calculateAverage() {
    let total = 0;

    for (let i = 0; i < students.length; i++) {
        total += students[i].grade;
    }

    let average = total / students.length;

    console.log(average);
}
calculateAverage();

console.log('===================================')


function addStudent(name, age, grade) {
    students.push({
        name: name,
        age: age,
        grade: grade
    });
}
addStudent("Peter", 14, 2);
console.log(students);

console.log('===================================')

// with AI didnt know the splice method 
function removeStudent(name) {
    for (let i = 0; i < students.length; i++) {
        if (students[i].name === name) {
            students.splice(i, 1);
            return;
        }
    }

    console.log("Student not found");
}

removeStudent("Max");







// Метод pop()
// let fruits = ["apple", "orange", "birn"]

//  fruits.pop() 

// console.log(fruits.length) // 2


// // Метод push()
// let fruit = ["apple","orange"]

// fruit.push("birn")

// console.log(fruit) // "apple", "orange", "birn"


// // Метод shift()
// let phones = ["iphone", "xiaomi", "samsung"] 

// phones.shift()

// console.log(phones) // "xiaomi", "samsung"


// // Метод unshift()
// let phone = ["iphone", "samsung"]

// phone.unshift( "xiaomi" )

// console.log(phone) // xiaomi,iphone,samsung


// // Метод concat()
// const starterPack = ["sword","Bread"]
// const loot = ["Gold", "Gem"]
// const fullInventory = starterPack.concat(loot)

// console.log(fullInventory) // sword,bread,gold,gem


// // Метод filter
// const players = [12, 55, 30, 80, 10]
// const proPlayers = players.filter(lvl => lvl > 50) // результат [55, 80]


// // Метод map
// let lenghts = ['Bilbo', 'Gandalf', 'Nazgul'].map(item => item.lenghts)
// alert(lenghts) // 5, 7, 6
