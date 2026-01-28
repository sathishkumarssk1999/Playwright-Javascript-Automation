const {test, expect} = require('@playwright/test')

let user;
test.describe("Verify PAN Valid Test Cases", () => {

// run a test with --grep sanity
test('tag name @sanity',async ({}) => {
    user = "test1";
    console.log(user);
    console.log("test 1 sanity");
})

// run a test with --grep sanity
test('tag second @sanity',async ({}) => {
    console.log(user);
    console.log("test 2 sanity");
})

// run a test with --grep smoke
test('tag third @smoke',async ({}) => {
    console.log(user);
    console.log("test 1 sanity");
})

// run a test with --grep smoke
test('tag fourth @smoke',async ({}) => {
    console.log(user);
    console.log("test 1 sanity");
})

// run a test with --grep @sanity@smoke
test('tag fifth @sanity@smoke',async ({}) => {
    console.log(user);
    console.log("test 1 sanity");
})

});