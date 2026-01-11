const arr = [1, 2, 3, 4]
// Output: [1, 4, 9, 16]
const ans = arr.reduce((acc, curr) => {
    acc.push(curr*curr);
    return acc;
},[])//need to initialise it 


const ans2 = arr.filter((curr)=>{
    //getting even numbers
    return curr%2===0;
    
});//only return true values
const ans3 = arr.map((curr)=>{
    return curr*curr;
    
});
//creates multiple arrays should not use much

//when we use chaining we first use filter and then use map
console.log(ans);
console.log(ans2);
console.log(ans3);