// Configuration
const TURN_KEY_ID = '49810dacddcd9fe68c8e7dd0b4bfe85d'
const TURN_API_KEY = '6e982c813fa99e99020d9b14a813261172d7a01f7a2e2d49f4d6d0c1cac28db9'
// WARNING: Credentials hardcoded. Use environment variables (wrangler secret).

addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

async function getIceServers() {
  const response = await fetch('https://rtc.live.cloudflare.com/v1/turn/keys/' + TURN_KEY_ID + '/credentials/generate-ice-servers', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${TURN_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ ttl: 86400 })
  })
  
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
  
  const data = await response.json()
  return data.iceServers
}

async function handleRequest(request) {
  const url = new URL(request.url)
  
  if (url.pathname === '/ice-servers') {
    const iceServers = await getIceServers()
    return new Response(JSON.stringify({ iceServers }), {
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }
    })
  }
  
  return new Response('Not found', { status: 404 })
}
