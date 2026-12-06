import { APIRequestContext } from "@playwright/test";

export class ApiHelper {

    private readonly request: APIRequestContext;
    private readonly baseURL: string;

    constructor(request: APIRequestContext, baseURL: string) {
        this.baseURL = baseURL;
        this.request = request;
    }

    //GET
    async GET(endPoint: string, headers?: Record<string, string>) {
        let response = await this.request.get(`${this.baseURL}${endPoint}`, {
            headers: headers
        });
        return {
            body: await response.json(),
            statusCode: response.status(),
            statusText: response.statusText()
        }
    }

    //POST
    async POST(endPoint: string, data: object, headers?: Record<string, string>) {
        let response = await this.request.post(`${this.baseURL}${endPoint}`, {
            data: data,
            headers: headers
        });
        return {
            body: await response.json(),
            statusCode: response.status(),
            statusText: response.statusText()
        }
    }

    //PUT
    async PATCH(endPoint: string, data: object, headers?: Record<string, string>) {
        let response = await this.request.patch(`${this.baseURL}${endPoint}`, {
            data: data,
            headers: headers
        });
        return {
            body: await response.json(),
            statusCode: response.status(),
            statusText: response.statusText()
        }
    }

    //DELETE
    async DELETE(endPoint: string, header: Record<string, string>) {
        let response = await this.request.delete(`${this.baseURL}${endPoint}`, {
            headers: header
        });

        return {
            statusCode: response.status(),
            statusText: response.statusText()
        }
    }
}

