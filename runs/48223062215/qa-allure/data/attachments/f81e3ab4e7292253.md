# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api/user.api.individual.spec.ts >> @regression Update a user test
- Location: tests/api/user.api.individual.spec.ts:44:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 401
```

# Test source

```ts
  1  | 
  2  | 
  3  | import { meta } from 'reporting-labs';
  4  | import { test, expect } from '../../src/fixtures/apifixtures';
  5  | 
  6  | 
  7  | const TOKEN = process.env.API_TOKEN!;
  8  | 
  9  | let AUTH_HEADER = {
  10 |     Authorization: `Bearer ${TOKEN}`
  11 | };
  12 | 
  13 | 
  14 | //helper - generic function -- create a user (POST CALL):
  15 | async function createUser(apiHelper: any) {
  16 |     //User JS Object:
  17 |     let userData = {
  18 |         name: 'apiautomation',
  19 |         email: `apiautomation_${Date.now()}@open.com`,
  20 |         gender: 'male',
  21 |         status: 'active'
  22 |     };
  23 | 
  24 |     let response = await apiHelper.post('/public/v2/users', userData, AUTH_HEADER);
> 25 |     expect(response.status).toBe(201);
     |                             ^ Error: expect(received).toBe(expected) // Object.is equality
  26 |     return response.body;
  27 | }
  28 | 
  29 | //Test 1: Create a user test + verify: AAA
  30 | //POST ---> userID ---> GET /userID --> verify
  31 | test('@regression Create a user test', async ({ apiHelper }) => {
  32 |     //create a user:
  33 |     let userResponse = await createUser(apiHelper);
  34 | 
  35 |     //get a user:
  36 |     let getResponse = await apiHelper.get(`/public/v2/users/${userResponse.id}`, AUTH_HEADER);
  37 |     expect(getResponse.status).toBe(200);
  38 |     expect(getResponse.body.name).toBe('apiautomation');
  39 | });
  40 | 
  41 | 
  42 | //Test 2: Update a user test + verify: AAA
  43 | //POST ---> userID ---> GET /userID --> PUT /userID ---> GET /userID --> verify
  44 | test('@regression Update a user test', async ({ apiHelper }) => {
  45 |     //1. create a user:
  46 |     let userResponse = await createUser(apiHelper);
  47 | 
  48 |     //2. get a user:
  49 |     let getResponse = await apiHelper.get(`/public/v2/users/${userResponse.id}`, AUTH_HEADER);
  50 |     expect(getResponse.status).toBe(200);
  51 |     expect(getResponse.body.name).toBe('apiautomation');
  52 | 
  53 |     //3. update a user:
  54 |     let userUpdatedData = {
  55 |         name: 'apiautomation-update',
  56 |         status: 'inactive'
  57 |     }
  58 |     let updateResponse = await apiHelper.put(`/public/v2/users/${userResponse.id}`, userUpdatedData, AUTH_HEADER);
  59 |     expect(updateResponse.status).toBe(200);
  60 |     expect.soft(updateResponse.body.name).toBe(userUpdatedData.name);
  61 |     expect.soft(updateResponse.body.status).toBe(userUpdatedData.status);
  62 | 
  63 |     //4. get a user:
  64 |     getResponse = await apiHelper.get(`/public/v2/users/${userResponse.id}`, AUTH_HEADER);
  65 |     expect(getResponse.status).toBe(200);
  66 |     expect(getResponse.body.name).toBe(userUpdatedData.name);
  67 |     expect.soft(getResponse.body.status).toBe(userUpdatedData.status);
  68 | 
  69 | });
  70 | 
  71 | 
  72 | //Test 3: Delete a user test + verify: AAA
  73 | //POST ---> userID ---> GET /userID --> Delete /userID (204) ---> GET /userID (404) --> verify
  74 | test('@regression Delete a user test', async ({ apiHelper }) => {
  75 |     //1. create a user:
  76 |     let userResponse = await createUser(apiHelper);
  77 | 
  78 |     //2. get a user:
  79 |     let getResponse = await apiHelper.get(`/public/v2/users/${userResponse.id}`, AUTH_HEADER);
  80 |     expect(getResponse.status).toBe(200);
  81 |     expect(getResponse.body.name).toBe('apiautomation');
  82 | 
  83 |     //3. delete a user:
  84 |     let updateResponse = await apiHelper.delete(`/public/v2/users/${userResponse.id}`, AUTH_HEADER);
  85 |     expect(updateResponse.status).toBe(204);
  86 | 
  87 |     //4. get a user:
  88 |     getResponse = await apiHelper.get(`/public/v2/users/${userResponse.id}`, AUTH_HEADER);
  89 |     expect(getResponse.status).toBe(404);
  90 |     expect(getResponse.body.message).toBe('Resource not found');
  91 | });
  92 | 
  93 | 
  94 | //calendar code + video
  95 | 
  96 | 
  97 | 
```