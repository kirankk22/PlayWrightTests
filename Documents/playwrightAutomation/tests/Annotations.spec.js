const {test, expect}=require('@playwright/test')

//only
/* 
test.only('test1', async({page})=>{
    console.log('This is test1')
});
*/

//skip
/*
test.skip('test2', async({page})=>{
    console.log('This is test2')
});


//skip with condition
test('test3', async({page, browserName})=>{
    console.log('this is test3')
    if (browserName==='chromium'){
        test.skip()
    }
})


//Fixme - similar to skip method
test('test4', async({page})=>{
    test.fixme()
    console.log('this is test 4 ...')
})


//Fail - negative testing
test('test5', async({page})=>{
    test.fail() //expected
    console.log('this is test 5 ...')
    expect(1).toBe(2) //actual note: if both expected and actual is failed then the test is pass
})

test('test6', async({page, browserName})=>{
    console.log('this is test6 ....')
    if(browserName==='firefox'){
        test.fail() //expected
    }
})
*/
//slow()
test('test7', async({page})=>{
    //test.slow()
    test.setTimeout(5000)
    await page.goto('https://demoblaze.com/index.html')
    console.log("this is test 7 ....")
})