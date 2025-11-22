import {test as baseTest} from "@playwright/test";
type MyFixtures={
    logindata:any;
    testdata:any;
}
export const test = baseTest.extend< MyFixtures >({
    logindata:{
        uname:"Admin",
        paw:"admin123"
    },
    testdata:{
        fname:"Sam",
        mname:"D",
        lname:"Ovel",
        email:"Ovel@gamil.com"
    }

    })
export {expect} from "@playwright/test";