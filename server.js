//contollrt ,public ,router ,view
//view-1.admin 2layout 3 user admin(addProduct.ejs),layout(header,footer,navbar) view- home.ejs,pagenotfound.ejs
//router-adminRouter,userRouter
const express=require('express');
const path=require('path');
const homeRouter=require('./router/homeRouter.js')
const adminRouter=require('./router/adminRouter.js')
const userRouter=require('./router/userRouter.js')
PORT=3000;
const server=express();
server.use(express.urlencoded({extended:true}))
server.use(express.json());

server.set('view engine','ejs');
server.set('views','view');


server.use(express.static(path.join(__dirname,'public')));
// console.log("path is: ",path.join(__dirname,'public'));
server.use(homeRouter);
server.use(adminRouter);
server.use(userRouter);
server.listen(PORT,()=>{
    console.log(`Server running at: http://localhost:${PORT}`);
    
})