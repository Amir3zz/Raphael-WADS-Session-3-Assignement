export async function POST(request) {
  const body = await request.json();

  return {
    json: async () => ({
      barcode: body.barcode
    })
  };
}