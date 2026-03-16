export default {
  async fetch(request: Request): Promise<Response> {
    return new Response("", {
      headers: {
        "x-skip-request": "",
      },
    });
  },
};
