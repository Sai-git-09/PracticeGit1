
import { test } from "@playwright/test";
test.describe("practice of describe",async()=>{
    //test.skip(({browserName})=>{
      //  return browserName==="chromium"
    //})
    test("Practice Test 1", async ({ page }) => {
        console.log("Starting Practice Test 1");
        console.log("Ending Practice Test 1");
    })
    
    test("Practice Test 2", async ({ page }) => {
        console.log("Starting Practice Test 2");
        console.log("Ending Practice Test 2");
    })
    
    test("Practice Test 3", async ({ page }) => {
        console.log("Starting Practice Test 3");
        console.log("Ending Practice Test 3");
    })
})
test.fixme("Practice Test 4", async ({ page, browserName }) => {
    console.log("Starting Practice Test 4");
    console.log("Ending Practice Test 4");
})

test.fail("Practice Test 5", async ({ page,browserName }) => {
    console.log("Starting Practice Test5");
    console.log("Ending Practice Test 5");
})

test("Practice Test 6", async ({ page,browserName }) => {
    test.skip(browserName==='firefox')
    console.log("Starting Practice Test 6");
    console.log("Ending Practice Test 6");
})
