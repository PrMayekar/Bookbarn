let type = "Honda"

const users = [{id:1},{id:2},{id:3}]

function userLeave(id){
    const index = users.findIndex(user => user.id === id);

    if(index!==-1){
        return users.splice(index,1)[0];
    }
}

const car = {type, model:"500", color:"white"};

console.log(users);

let result = userLeave(2);
console.log(result); 
console.log(users);