import app = require("./app");
import envVars = require("./app/config/env");
import env = require("./app/config/env");

let server : Server;


const startServer = async() => {
  try {

      await mongoose.connect("envVars.DBURL")

 console.log("Connected to DB!!");
 
server = app.listen(5000,()=>{
    console.log("Server is listing to port 5000");
 })
  } catch (error) {
     console.log(error);
  }
 }
 
 startServer()
  process.on("SIGTERN",()=> {
   console.log("SIGTERM signal recieved... Server shutting down");
   if(server){
      server.close(()=> {
               process.exit(1)

      });

     process.exit(1) 
   }
 })
  process.on("SIGTERN",()=> {
   console.log("SIGTERM Exception detected... Server shutting down");
   if(server){
      server.close(()=> {
               process.exit(1)

      });

     process.exit(1) 
   }
 })
 process.on("unhandledRejection",(err)=> {
   console.log("unhandled Rejection detected... Server shutting down",err);
   if(server){
      server.close(()=> {
               process.exit(1)

      });

     process.exit(1) 
   }
 })
  process.on("uncaughtException",(err)=> {
   console.log("uncaught Exception detected... Server shutting down",err);
   if(server){
      server.close(()=> {
               process.exit(1)

      });

     process.exit(1) 
   }
 })
 throw new Error("I forgot to handle this local erro")
 Promise.reject(new Error("I forgot to catch this promise"))
