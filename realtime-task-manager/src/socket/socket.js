
const { Server } = require("socket.io");
const onlineUsers = new Map();

module.exports = (server)=>{
 const io = new Server(server,{cors:{origin:"*"}});

 io.on("connection", socket=>{
  socket.on("joinProject", ({projectId,userId})=>{
    socket.join(projectId);

    if(!onlineUsers.has(projectId))
      onlineUsers.set(projectId,new Set());

    onlineUsers.get(projectId).add(userId);

    io.to(projectId).emit("presenceUpdate",
      Array.from(onlineUsers.get(projectId)));
  });
 });

 return io;
}
