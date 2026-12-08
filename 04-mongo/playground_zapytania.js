//TASK 1
use ("company_db")
//db.employees.find({department:"Engineering"})

//TASK 2
//db.employees.insert({first_name:"Liam", last_name:"Carter", email:"liam.carter@techcorp.com", department:"Data", salary:87000, is_remote: true, skills:["Python", "MongoDB"]})
//db.employees.findOne({email:"liam.carter@techcorp.com"})

//TASK 3
//db.employees.find({is_remote: true}, {first_name: 1, last_name: 1, salary:1, _id: 0})
//.sort({salary: -1})

//TASK 4
db.employees.find({salary: {$gt: 75000}, city:{$in: ["New York", "Chicago"]}, skills:{$all: ["Python"]}})
.sort({salary: -1})
.limit(2)

// TASK 5


// TASK 6


// TASK 7


// TASK 8


// TASK 9


// TASK 10