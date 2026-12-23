import { expect, test } from '@playwright/test';
import { RestfulBookerClient, type BookingPayload } from '../../api/clients/restfulBooker.client';

test('Booking lifecycle', async ({ request }) => {
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl || !baseUrl.startsWith('https://')) {
    throw new Error('Set API_BASE_URL in .env to the HTTPS Restful Booker URL.');
  }

  const username = process.env.BOOKER_USERNAME;
  const password = process.env.BOOKER_PASSWORD;
  if (!username || !password) {
    throw new Error('Set BOOKER_USERNAME and BOOKER_PASSWORD in .env.');
  }

  const booker = new RestfulBookerClient(request, baseUrl);

  // 1. Authentication — POST /auth and save the token.
  const authResponse = await booker.createToken(username, password);
  const authResponseJson = await authResponse.json()
  if(!authResponseJson.token){
    throw new Error('Token is empty');
  }
  const bearerToken = authResponseJson.token;

  // 2. Create Booking — POST /booking and save the booking ID.
  const booking: BookingPayload = {
    firstname: 'Taylor',
    lastname: 'Example',
    totalprice: 150,
    depositpaid: true,
    bookingdates: {
      checkin: '2027-04-10',
      checkout: '2027-04-12',
    },
    additionalneeds: 'Breakfast',
  };

  const createResponse = await booker.createBooking(booking);
  expect(createResponse.status()).toBe(200);
  const createResponseJson = await createResponse.json();
  const bookingId = createResponseJson.bookingid;

  // 3. Read Booking — GET by ID and compare the response with the original payload.
  const getBookingResponse = await booker.getBooking(bookingId);
  expect(getBookingResponse.status()).toBe(200);
  const getBookingResponseJson = await getBookingResponse.json();

  expect(getBookingResponseJson).toEqual(booking);

  // 4. Update Booking — PUT the full payload with the new checkout date and auth token.
  const updatedBooking: BookingPayload = {
    ...booking,
    bookingdates: {
      ...booking.bookingdates,
      checkout: '2027-06-14',
    },
  };

  const updateBookingResponse = await booker.updateBooking(bookingId, updatedBooking, bearerToken);
  expect(updateBookingResponse.status()).toBe(200);
  const updateBookingResponseJson = await updateBookingResponse.json();
  expect(updateBookingResponseJson).toEqual(updatedBooking);


  // 5. Delete Booking — DELETE by ID with the auth token and assert 201.
  const deleteBookingResponse = await booker.deleteBooking(bookingId, bearerToken);
  expect(deleteBookingResponse.status()).toBe(201);
 
  // Confirm deletion — GET the same ID and assert 404.
  const getDeleteResponse = await booker.getBooking(bookingId);
  expect(getDeleteResponse.status()).toBe(404);

});
