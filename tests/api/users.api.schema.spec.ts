//schema : type of response data
//ajv -> npde lib for the schema validation
//npm install ajv

import { test, expect } from '../../src/fixtures/apifixtures';
import Ajv from 'ajv';

let userId: string;
const API_BASE_URL = process.env.API_BASE_URL;

let AUTH_HEADER = {
    Authorization: process.env.API_TOKEN!
}

//set up the ajv
let ajv = new Ajv();

let userSchema = {
    "type": "object",
    "properties": {
        "created_at": {
            "type": "string"
        },
        "email": {
            "type": "string"
        },
        "id": {
            "type": "string"
        },
        "name": {
            "type": "string"
        },
        "read_only": {
            "type": "boolean"
        },
        "status": {
            "type": "string"
        },
        "updated_at": {
            "type": "string"
        }
    },
    "required": [
        "created_at",
        "email",
        "id",
        "name",
        "read_only",
        "status",
        "updated_at"
    ]
}

let userArraySchema = {
    "type": "object",
    "properties": {
        "data": {
            "type": "array",
            "items": userSchema
        },
        "meta": {
            "type": "object",
            "properties": {
                "has_more": {
                    "type": "boolean"
                },
                "next_cursor": {},
                "total": {}
            },
            "required": [
                "has_more",
                "next_cursor",
                "total"
            ]
        }
    },
    "required": [
        "data",
        "meta"
    ]
}

test('GET a specific user', async ({ apiHelper }) => {
    let userData = {
        name: 'Pooja Khatiyan',
        email: `pooja.khatiyan_${Date.now()}@yopmail.com`
    }

    //create a user
    let CreateResponse = await apiHelper.POST(`${API_BASE_URL}/public/v3/users`, userData, AUTH_HEADER);
    userId = CreateResponse.body.id;
    console.log('user id is :', userId);

    //get a user
    let UserResponse = await apiHelper.GET(`${API_BASE_URL}/public/v3/users/${userId}`, AUTH_HEADER);
    expect(UserResponse.statusCode).toBe(200);

    //schema validation code
    let validate = ajv.compile(userSchema);
    let isSchemaValid = validate(UserResponse.body);
    if (!isSchemaValid) {
        console.log('Schema error : ', validate.errors);
    }
    expect(isSchemaValid).toBeTruthy();
})


test('GET -- all user', async ({ apiHelper }) => {
    //get a user
    let getUsersResponse = await apiHelper.GET(`${API_BASE_URL}/public/v3/users`, AUTH_HEADER);
    expect(getUsersResponse.statusCode).toBe(200);

    //schema validation code
    let validate = ajv.compile(userArraySchema);
    let isSchemaValid = validate(getUsersResponse.body);
    if (!isSchemaValid) {
        console.log('Schema error : ', validate.errors);
    }
    expect(isSchemaValid).toBeTruthy();
})