import { test, expect } from '../../src/fixtures/apifixtures'
let userId: string;
let userName: String = "";

let AUTH_HEADER = {
    Authorization: process.env.API_TOKEN!
}
const API_BASE_URL = process.env.API_BASE_URL;

test.describe.serial('running e2e go rest crud api tests', () => {

    test('Get Api -- Fetch all users', async ({ apiHelper }) => {
        let response = await apiHelper.GET(`${API_BASE_URL}/public/v3/users`, AUTH_HEADER);
        //console.log('response is : ', response.body);
        expect(response.statusCode).toBe(200);
        expect(response.statusText).toBe('OK');
    })

    test('create a new user', async ({ apiHelper }) => {
        let userData = {
            name: 'Pooja Khatiyan',
            email: `pooja.khatiyan_${Date.now()}@yopmail.com`
        }
        let response = await apiHelper.POST(`${API_BASE_URL}/public/v3/users`, userData, AUTH_HEADER);
        userId = response.body.id;
        console.log('user id is :', userId);
        expect(response.statusCode).toBe(201);
        expect(response.statusText).toBe('Created');
        expect(response.body.id).not.toBeNull();
        expect(response.body.name).toBe(userData.name);
    })

    test('update the user', async ({ apiHelper }) => {
        let userUpdateData = {
            name: 'Pooja Latiyan',
            email: `pooja.latiyan${Date.now()}@yopmail.com`
        }
        let response = await apiHelper.PATCH(`${API_BASE_URL}/public/v3/users/${userId}`, userUpdateData, AUTH_HEADER);
        userName = response.body.name;
        expect(response.statusCode).toBe(200);
        expect(response.body.name).toBe(userUpdateData.name);
        expect(response.statusText).toBe('OK');
    })

    test(`get the Specific user user ${userName}`, async ({ apiHelper }) => {
        let response = await apiHelper.GET(`${API_BASE_URL}/public/v3/users/${userId}`, AUTH_HEADER);
        expect(response.statusCode).toBe(200);
        expect(response.statusText).toBe('OK');
    })

    test(`delete the Specific user user ${userName}`, async ({ apiHelper }) => {
        let response = await apiHelper.DELETE(`${API_BASE_URL}/public/v3/users/${userId}`, AUTH_HEADER);
        expect(response.statusCode).toBe(204);
        expect(response.statusText).toBe('No Content');
    })

})