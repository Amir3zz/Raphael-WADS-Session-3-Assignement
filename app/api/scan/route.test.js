import { POST } from "./route";

test("returns correct response", async () => {
    const mockRequest = {
        json: async () => ({
            barcode: "123"
        })
    };

    const response = await POST(mockRequest);
    const data = await response.json();
    expect(data.barcode).toBe("123");
});