import { ApiHelper } from '../../src/api/ApiHelper';
import { test, expect } from '../../src/fixtures/apifixtures'

const API_BASE_URL = process.env.API_BASE_URL;
let AUTH_HEADER = {
    Authorization: process.env.API_TOKEN!
}
let userData = {
    name: 'Pooja Khatiyan',
    email: `pooja.khatiyan_${Date.now()}@yopmail.com`
}

let updatedUserData = {
    name: 'Pooja Latiyan',
    email: `pooja.latiyan_${Date.now()}@yopmail.com`
}

async function createUser(apiHelper: ApiHelper) {
    let response = await apiHelper.POST(`${API_BASE_URL}/public/v3/users`, userData, AUTH_HEADER);
    let userId = response.body.id;
    console.log('user id is :', userId);
    expect(response.statusCode).toBe(201);
    expect(response.statusText).toBe('Created');
    expect(response.body.id).not.toBeNull();
    expect(response.body.name).toBe(userData.name);
    return response.body;
}

//Create a user --POST -- fetch userID -- GET
test('@regression POST- Create a new user', async ({ apiHelper }) => {
    let userResponse = await createUser(apiHelper);
    let response = await apiHelper.GET(`${API_BASE_URL}/public/v3/users/${userResponse.id}`, AUTH_HEADER);
    expect(response.statusCode).toBe(200);
    expect(response.body.name).toBe(userData.name);
})

//Update a User --POST -- userId --PATCH ---GET

test('PATCH- Update a user', async ({ apiHelper }) => {
    let userResponse = await createUser(apiHelper);
    let response = await apiHelper.PATCH(`${API_BASE_URL}/public/v3/users/${userResponse.id}`, updatedUserData, AUTH_HEADER);
    expect(response.statusCode).toBe(200);
    expect(response.body.name).toBe(updatedUserData.name);
    let getResponse = await apiHelper.GET(`${API_BASE_URL}/public/v3/users/${userResponse.id}`, AUTH_HEADER);
    expect(getResponse.statusCode).toBe(200);
    expect(getResponse.body.name).toBe(updatedUserData.name);
})


//delete a user -- POST - DELETE --GET

// test('DELETE- Delete a user', async ({ apiHelper }) => {
//     let userResponse = await createUser(apiHelper);
//     let response = await apiHelper.DELETE(`/public/v3/users/${userResponse.id}`, AUTH_HEADER);
//     expect(response.statusCode).toBe(204);
//     expect(response.statusText).toBe('No Content');
//     let getResponse = await apiHelper.GET(`/public/v3/users/${userResponse.id}`, AUTH_HEADER);
//     expect(getResponse.statusCode).toBe(404);
//     expect(getResponse.statusText).toBe('Not Found');
//     expect(getResponse.body.code).toBe('not_found');
// })