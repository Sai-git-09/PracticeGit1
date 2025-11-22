import {test} from "../Fixtures/MyCustomFixtures";
test("Practice test 1",async({fixture1,workerFixture1})=>{
console.log(fixture1)
console.log(workerFixture1)
})
test("Practice test 2",async({workerFixture1,fixture1})=>{
console.log(workerFixture1)
console.log(fixture1)
})