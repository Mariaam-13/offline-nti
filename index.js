
const express = require("express");
let courseRouter = require("./routes/course-routes")


const app = express();
app.use(express.json())
app.use("/api/v1/courses" , courseRouter);







 app.listen(5000,()=>{
    console.log("Server is running on port 5000");
 });