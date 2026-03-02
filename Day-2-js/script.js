// Create
const students = {
    name:"Mayank Yadav" ,
    city:"Sonipat",
};

// Read
console.log(students);
console.log(students.name);
console.log(students['city'])
console.log(students["name"]);


// Update
students['country']="INDIA";
students["city"]="Mumbai";
console.log(students)



// Delete
delete students.name;
console.log(students);


// copy
const student2= students ;
student2.city="Jaipur"

console.log(students)
console.log(student2)
