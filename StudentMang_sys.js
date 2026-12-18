const Student = [
            { 
                id :1,
                name: "Rahul Patil",
                email: "rahul@gmail.com",
                course: "MERN Stack",
                marks: 85,
                city: "Pune",
                isActive: true,
            },
            {
                id: 2,
                name: "Priya Sharma",
                email: "priya@gmail.com",
                course: "Java",
                marks: 92,
                city: "Mumbai",
                isActive: true,
            },
            {
               id: 3,
               name: "Amit Deshmukh",
               email: "amit@gmail.com",
               course: "Python",
               marks: 68,
               city: "Pune",
               isActive: false,
            },
            {
                id: 4,
                name: "Sneha Joshi",
                email: "sneha@gmail.com",
                course: "MERN Stack",
                marks: 75,
                city: "Nashik",
                isActive: true,
            },
            {
                id: 5,
                name: "Rohan Shinde",
                email: "rohan@gmail.com",
                course: "Java",
                marks: 55,
                city: "Mumbai",
                isActive: true,
            },
            {
                id: 6,
                name: "Neha Pawar",
                email: "neha@gmail.com",
                course: "Python",
                marks: 88,
                city: "Pune",
                isActive: true

            }
        ];
      
        console.log('--Student Records--')
        console.log(Student)

        const d = Student.map(student => {
            return{
                name : student.name,
                email : student.email,
                course : student.course
            };
        });
        console.log(d);

        const r = Student.filter(function(student){
            return student.course === "MERN Stack";
        });
        console.log(r)
        
        const m = Student.filter(student => {
            return student.marks > 75;
        });
        console.log(m)

        const f = Student.find(student =>{
            return student.id == 3;
        });

        console.log(f)

        const sort = Student.sort((a,b) => {
            return  b.marks - a.marks;
        });
        console.log(sort)

        let name = Student.map(student =>{
            return student.name.toUpperCase();
        });
        console.log(name)

        