import { test } from "@playwright/test";
import fs from "fs";
import { parse } from "csv-parse/sync";

const records = parse(fs.readFileSync("TestData/testdata.csv"), {
    columns: true,
    skip_empty_lines: true,
    //delimiter:";"
})

records.forEach((record)=>{
    test(`Get Data from CSV - ${record.id}`, async ({  page }) => {
        //console.log(records);
        await page.goto("https://demoqa.com/automation-practice-form");
        await page.getByPlaceholder('First Name').fill(record.Firstname);
        await page.getByPlaceholder('Last Name').fill(record.Lastname);
    })

})


// for (const record of records) {

//     test(`Get Data from CSV - ${record.id}`, async ({ page }) => {
//         //console.log(records);
//         await page.goto("https://demoqa.com/automation-practice-form");
//         await page.getByPlaceholder('First Name').fill(record.Firstname);
//         await page.getByPlaceholder('Last Name').fill(record.Lastname);
//     })
// }