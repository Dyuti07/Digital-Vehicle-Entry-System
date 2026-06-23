const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Employee = require("./models/Employee");

dotenv.config();

const firstNames = [
  "Aravind", "Sanjay", "Priya", "Rajesh", "Meena", "Vijay", "Anitha", "Ramesh", "Sunita", "Kishore",
  "Arjun", "Deepa", "Manoj", "Kavitha", "Prakash", "Suresh", "Lakshmi", "Venkat", "Geetha", "Mohan",
  "Divya", "Naveen", "Swathi", "Prasad", "Harini", "Ravi", "Sneha", "Kalyan", "Padma", "Siddharth",
  "Anil", "Deepika", "Rahul", "Priyanka", "Vikram", "Snehal", "Aditya", "Rashmi", "Kiran", "Shilpa",
  "Arun", "Bhavana", "Karthik", "Sandhya", "Mahesh", "Roopa", "Ganesh", "Jyothi", "Satish", "Uma"
];

const lastNames = [
  "Kumar", "Sharma", "Reddy", "Singh", "Rao", "Varma", "Nair", "Tiwari", "Gupta", "Prasad",
  "Babu", "Rani", "Lal", "Bharathi", "Latha", "Ram", "Sarma", "Goud", "Chary", "Murthy",
  "Patil", "Deshmukh", "Joshi", "Kulkarni", "Mehta", "Shah", "Iyer", "Iyengar", "Menon", "Pillai"
];

const departments = [
  "CORPORATE", "MILAN", "SERVICES & OTHERS - KBU", "D&E", "ELECTRONICS",
  "PRITHVI", "CDO", "AKASH", "CPED", "CP-IGMP", "SFD", "NAG", "GSD",
  "REFURBISHMENT", "LR-SAM", "B-05", "VIZAG UNIT", "KONKURS-M",
  "COMPONENTS PRODUCTION", "SERVICES & OTHERS - BG", "INVAR",
  "LAUNCHER", "ASTRA"
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected for Large Scale Seeding");
    await Employee.deleteMany();

    const employees = [];
    let idCounter = 10001;

    departments.forEach((dept) => {
      // 30 employees per department as requested
      for (let i = 0; i < 30; i++) {
        const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
        const name = `${firstName} ${lastName}`;
        
        // Age Logic: 
        // ~30% Retired (born 1950-1965)
        // ~70% Active (born 1967-2000)
        let birthYear;
        const rand = Math.random();
        if (rand < 0.3) {
          birthYear = 1950 + Math.floor(Math.random() * 16); // 1950-1965 (Retired)
        } else {
          birthYear = 1967 + Math.floor(Math.random() * 34); // 1967-2000 (Active)
        }

        const phone = `90000${idCounter}`; // 10 digit format

        employees.push({
          employeeId: idCounter.toString(),
          name: name,
          phone: phone,
          department: dept,
          dateOfBirth: new Date(birthYear, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1)
        });
        
        idCounter++;
      }
    });

    await Employee.insertMany(employees);
    console.log(`Successfully seeded ${employees.length} employees across 23 departments.`);
    process.exit();
  })
  .catch((err) => {
    console.log(err);
    process.exit();
  });