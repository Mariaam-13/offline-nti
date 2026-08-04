const fs = require("fs");

let courses = JSON.parse(
    fs.readFileSync("./data/courses-data.json", "utf-8")
);

const getAllCourses = ((req,res)=>{

res.status(200).json({
    status: "success",
    count: courses.length,
    data: { courses },

    });
});



const createCourses =((req,res)=>{
const newId = courses[courses.length-1].id + 1;
const newCourse = {
    id: newId,
    ...req.body
}
courses.push(newCourse);
fs.writeFile("./data/courses-data.json", JSON.stringify(courses,null,2),(err)=>{
if(err){
    return res.status(500).json({message: "erroe savaing data"});
}
res.status(201).json({
    status: "success",
    message: "course added",
    data: { newCourse },
});
},
);
});



const getById = ((req , res) => {
    const courseID = +req.params.id;

    const course = courses.find((c) => c.id === courseID);
    if(!course)
    {
        return res.status(404).json({
            status: "error",
            message: "course not found",
        });
    }
        res.status(200).json({
            status: "success",
            data: {course}, 
        });
    
});


const updateCourse = ((req , res) =>{

    const courseID = +req.params.id;

    const course = courses.find((c) => c.id === courseID);
    if(!course)
    {
        return res.status(404).json({
            status: "error",
            message: "course not found",
        });
    }

    const updatedCourse = Object.assign(course , req.body);

    fs.writeFile("./data/courses-data.json" , JSON.stringify(courses , null , 2), ()=>{
        res.status(200).json({
            status: "success",
            message: "course updated",
            data: {
                courses: updatedCourse,
            }
        })
    })


});



const deleteCourse = ((req , res)=>{
    const courseID = +req.params.id;

    const index = courses.findIndex((c)=> c.id === courseID);
    if(index == -1)
    {
        return res.status(404).json({
            status: "error",
            message: "course not found",
        });
    }

    courses.splice(index, 1);
     fs.writeFile("./data/courses-data.json" , JSON.stringify(courses , null , 2), ()=>{
        res.status(200).json({
            status: "success",
            message: "course deleted",
        })
    
});
});

module.exports ={
    getAllCourses,
    createCourses,
    getById,
    updateCourse,
    deleteCourse,
  
}


