import { test, expect } from '@playwright/test'
import { time } from 'node:console';

let AUTH_TOKEN = {
    Authorization: 'Bearer gorest_9uDxWZJpKfyQHJfzd2C5exELBu7H2MBgqdLoOAHq4vp1hv5p3'
}

test('get specific user test', async ({ request }) => {
    let response = await request.get('https://gorest.co.in/public/v3/users/01a23a0c-7486-7510-967b-421317b1c779', {
        headers: AUTH_TOKEN
    });
    console.log('response is :', response);
    let jsonBody = await response.json();
    console.log('json body is : ', jsonBody);
    expect(response.status()).toBe(200);
})

test('get all users test ', async ({ request }) => {
    let apiResponse = await request.get('https://gorest.co.in/public/v3/users', {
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
    let apiResponse = await request.post('https://gorest.co.in/public/v3/users', {
        headers: AUTH_TOKEN,
        data: userData
    });
    console.log('api response is : ', await apiResponse.json());
    console.log('status code is : ', apiResponse.status());
    console.log('status text is : ', apiResponse.statusText());
})

test('update the user tset', async ({ request }) => {
    let userData = {
        email: `puja.latiyan_${Date.now()}@yopmail.com`
    }
    let apiResponse = await request.patch('https://gorest.co.in/public/v3/users/01a23cec-bdea-7884-a6bc-0a5f3338594f', {
        headers: AUTH_TOKEN,
        data: userData
    });

    console.log('api response is :', await apiResponse.json())
    console.log('status code is : ', apiResponse.status());
    console.log('status text is : ', apiResponse.statusText());
})


test('delete the user tset', async ({ request }) => {
    let apiResponse = await request.delete('https://gorest.co.in/public/v3/users/01a23ceb-a77e-7aef-a274-8031215a9634', {
        headers: AUTH_TOKEN
    });
    console.log('status code is : ', apiResponse.status());
    console.log('status text is : ', apiResponse.statusText());
})
