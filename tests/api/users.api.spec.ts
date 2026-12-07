import { test, expect } from '@playwright/test'
import { time } from 'node:console';

let AUTH_TOKEN = {
    Authorization: 'Bearer gorest_9uDxWZJpKfyQHJfzd2C5exELBu7H2MBgqdLoOAHq4vp1hv5p3'
}
const API_BASE_URL = process.env.API_BASE_URL;
let userId: string;

test('get all users test ', async ({ request }) => {
    let apiResponse = await request.get(`${API_BASE_URL}/public/v3/users`, {
        headers: AUTH_TOKEN
    });
    let getRequestResponse = await apiResponse.json();
    console.log('fetch all users details : ', getRequestResponse);
    let statusCode = apiResponse.status();
    console.log('status code is : ', statusCode);
    console.log('status text is : ', apiResponse.statusText());
    expect(apiResponse.status()).toBe(200);
})

test('create a user ', async ({ request }) => {

    let userData = {
        name: 'vihan Latiyan',
        email: `vihan.latiyan_${Date.now()}@yopmail.com`
    }
    let apiResponse = await request.post(`${API_BASE_URL}/public/v3/users`, {
        headers: AUTH_TOKEN,
        data: userData
    });
    let responseBody = await apiResponse.json();
    userId = responseBody.id;
    console.log('user id is :', userId);
    console.log('api response is : ', await apiResponse.json());
    console.log('status code is : ', apiResponse.status());
    console.log('status text is : ', apiResponse.statusText());
})

test('get specific user test', async ({ request }) => {
    let response = await request.get(`${API_BASE_URL}/public/v3/users/01a2514d-43bf-7a1a-82e1-49d640dc7015`, {
        headers: AUTH_TOKEN
    });
    console.log('response is :', response);
    let jsonBody = await response.json();
    console.log('json body is : ', jsonBody);
    expect(response.status()).toBe(200);
})


test('update the user test', async ({ request }) => {
    let userData = {
        email: `puja.latiyan_${Date.now()}@yopmail.com`
    }
    let apiResponse = await request.patch(`${API_BASE_URL}/public/v3/users/01a2514d-43bf-7a1a-82e1-49d640dc7015`, {
        headers: AUTH_TOKEN,
        data: userData
    });

    console.log('api response is :', await apiResponse.json())
    console.log('status code is : ', apiResponse.status());
    console.log('status text is : ', apiResponse.statusText());
})


test('delete the user tset', async ({ request }) => {
    let apiResponse = await request.delete(`${API_BASE_URL}/public/v3/users/01a2514d-43bf-7a1a-82e1-49d640dc7015`, {
        headers: AUTH_TOKEN
    });
    console.log('status code is : ', apiResponse.status());
    console.log('status text is : ', apiResponse.statusText());
})
