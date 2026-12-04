export async function onRequest(context) {
  return Response.json({ reload: "now" });
}
