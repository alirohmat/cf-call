export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/ice-servers') {
      const iceServers = await getIceServers(env);
      return Response.json({ iceServers });
    }
    if (request.headers.get('Upgrade') === 'websocket') {
      return handleWebSocket(request);
    }
    return new Response('Not found', { status: 404 });
  }
};

async function getIceServers(env) {
  const response = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${env.TURN_KEY_ID}/credentials/generate-ice-servers`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${env.TURN_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ ttl: 86400 })
  });
  const data = await response.json();
  return data.iceServers;
}

function handleWebSocket(request) {
  const webSocketPair = new WebSocketPair();
  const [client, server] = Object.values(webSocketPair);
  server.accept();
  server.addEventListener('message', event => {
    server.send(JSON.stringify({ type: 'message', data: event.data }));
  });
  return new Response(null, { status: 101, webSocket: client });
}
