
const { assignUser } = require("../src/services/task.service");

test("assign user to task", ()=>{
 const task={assignees:[]};
 const result=assignUser(task,"user1");
 expect(result.assignees).toContain("user1");
});

test("prevent duplicate assignment", ()=>{
 const task={assignees:["user1"]};
 const result=assignUser(task,"user1");
 expect(result.assignees.length).toBe(1);
});
