import { APIRequestContext } from "@playwright/test";

export class ApiHelper {

    private readonly request: APIRequestContext;
    private readonly baseURL: string;

    constructor(request: APIRequestContext, baseURL: string) {
        this.baseURL = baseURL;
        this.request = request;
    }

    // Uses the full URL if given, otherwise prepends baseURL
    private buildUrl(endPoint: string): string {
        return endPoint.startsWith('http') ? endPoint : `${this.baseURL}${endPoint}`;
    }

    //GET
    async GET(endPoint: string, headers?: Record<string, string>) {
        let response = await this.request.get(this.buildUrl(endPoint), {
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
        let response = await this.request.post(this.buildUrl(endPoint), {
            data: data,
            headers: headers
        });
        return {
            body: await response.json(),
            statusCode: response.status(),
            statusText: response.statusText()
        }
    }

    //PATCH
    async PATCH(endPoint: string, data: object, headers?: Record<string, string>) {
        let response = await this.request.patch(this.buildUrl(endPoint), {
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
        let response = await this.request.delete(this.buildUrl(endPoint), {
            headers: header
        });

        return {
            statusCode: response.status(),
            statusText: response.statusText()
        }
    }
}