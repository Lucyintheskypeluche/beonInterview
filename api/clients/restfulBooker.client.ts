import type { APIRequestContext, APIResponse } from "@playwright/test";

export type BookingPayload = {
    firstname: string;
    lastname: string;
    totalprice: number;
    depositpaid: boolean;
    bookingdates: {
        checkin: string;
        checkout: string;
    };
    additionalneeds?: string;
};

export class RestfulBookerClient {
    constructor(
        private readonly request: APIRequestContext,
        private readonly baseUrl: string,
    ) {}

    createToken(username: string, password: string): Promise<APIResponse> {
        return this.request.post(new URL("/auth", this.baseUrl).href, {
            data: { username, password },
        });
    }

    createBooking(booking: BookingPayload): Promise<APIResponse> {
        return this.request.post(new URL("/booking", this.baseUrl).href, {
            headers: { Accept: "application/json" },
            data: booking,
        });
    }

    getBooking(bookingId: number): Promise<APIResponse> {
        return this.request.get(new URL(`/booking/${bookingId}`, this.baseUrl).href, {
            headers: { Accept: "application/json" },
            failOnStatusCode: false,
        });
    }

    updateBooking(bookingId: number, booking: BookingPayload, token: string): Promise<APIResponse> {
        return this.request.put(new URL(`/booking/${bookingId}`, this.baseUrl).href, {
            headers: { Accept: "application/json", Cookie: `token=${token}` },
            data: booking,
        });
    }

    deleteBooking(bookingId: number, token: string): Promise<APIResponse> {
        return this.request.delete(new URL(`/booking/${bookingId}`, this.baseUrl).href, {
            headers: { Cookie: `token=${token}` },
        });
    }
}
