const API_BASE_URL = "https://your-api.com"; // central API URL

export async function postInvoice(data: any) {
  return fetch(`${API_BASE_URL}/invoice`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
}
