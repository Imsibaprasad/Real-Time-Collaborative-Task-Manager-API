
exports.assignUser = (task, userId)=>{
 if(!task.assignees.includes(userId)){
   task.assignees.push(userId);
 }
 return task;
}
