// import { ApiHelper } from '../../src/api/ApiHelper';
// import { test, expect } from '../../src/fixtures/apifixtures'


// let AUTH_HEADER = {
//     Authorization: 'Basic YWRtaW46cGFzc3dvcmQxMjM='
// }
// let userData = {
//     firstname: "Pooja",
//     lastname: "Khatiyan",
//     totalprice: 111,
//     depositpaid: true,
//     bookingdates: {
//         checkin: "2026-12-25",
//         checkout: "2026-12-26"
//     },
//     additionalneeds: "Breakfast"
// }

// let updatedUserData = {
//     firstname: "Pooja",
//     lastname: "Latiyan",
//     bookingdates: {
//         checkin: "2026-12-26",
//         checkout: "2026-12-27"
//     }
// }

// async function createBooking(apiHelper: ApiHelper) {
//     let response = await apiHelper.POST('/booking', userData);
//     let bookingId = response.body.bookingid;
//     console.log('user id is :', bookingId);
//     expect(response.statusCode).toBe(200);
//     expect(response.statusText).toBe('OK');
//     expect(response.body.bookingid).not.toBeNull();
//     return response.body;
// }

// test('POST- Create a booking', async ({ apiHelper }) => {
//     let userResponse = await createBooking(apiHelper);
//     let response = await apiHelper.GET(`/booking/${userResponse.bookingid}`);
//     expect(response.statusCode).toBe(200);
//     expect(response.body.firstname).toBe(userData.firstname);
// })

// //Update a User --POST -- userId --PATCH ---GET

// test('PATCH- Update Booking', async ({ apiHelper }) => {
//     let bookingResponse = await createBooking(apiHelper);
//     let response = await apiHelper.PATCH(`/booking/${bookingResponse.bookingid}`, updatedUserData, AUTH_HEADER);
//     expect(response.statusCode).toBe(200);
//     expect(response.body.firstname).toBe(updatedUserData.firstname);
//     let getResponse = await apiHelper.GET(`/booking/${bookingResponse.bookingid}`);
//     expect(getResponse.statusCode).toBe(200);
//     expect(getResponse.body.firstname).toBe(updatedUserData.firstname);
// })


// //delete a user -- POST - DELETE --GET

// // test('DELETE- Delete a user', async ({ apiHelper }) => {
// //     let bookingResponse = await createBooking(apiHelper);
// //     let response = await apiHelper.DELETE(`/booking/${bookingResponse.bookingid}`, AUTH_HEADER);
// //     expect(response.statusCode).toBe(201);
// //     expect(response.statusText).toBe('Created');

// //     let getResponse = await apiHelper.GET(`/booking/${bookingResponse.bookingid}`);
// //     expect(getResponse.statusCode).toBe(404);
// //     expect(getResponse.statusText).toBe('Not Found');
   
// // })