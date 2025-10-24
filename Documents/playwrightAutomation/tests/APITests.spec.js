const {test, expect}=require('@playwright/test')
const { request } = require('http')

var userid;

test("Get users", async ({request})=>{
    const response = await request.get("https://reqres.in/api/users/2", 
        {
            headers: {
                "x-api-key": "reqres-free-v1"  // Replace with actual key
            }
        }
    );
    console.log(await response.json())
    expect(response.status()).toBe(200)

})

test ("Create user", async({request})=>{
   const response= await request.post('https://reqres.in/api/users',
        {
            headers:{
                "x-api-key": "reqres-free-v1"
            },

            data:{
                "name": "kiran",
                "job": "leader"
            }
        }
 );
console.log(await response.json())
expect(response.status()).toBe(201)

var res = await response.json()
userid=res.id
 

})

test("Update user", async({request})=>{
    const response= await request.put('https://reqres.in/api/users/'+userid,
        {
            headers:{
                "x-api-key": "reqres-free-v1"
            },

            data:{
                "name": "kiran",
                "job": "engineer"
            }
        }
 );
//console.log(await response.json())
expect(response.status()).toBe(200)

})

test("Delete user", async({request})=>{
    const response= await request.put('https://reqres.in/api/users/'+userid,
        {
            headers:{
                "x-api-key": "reqres-free-v1"
            }
        }
 );

expect(response.status()).toBe(200)
 
})