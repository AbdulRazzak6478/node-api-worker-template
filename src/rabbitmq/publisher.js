const { getChannel } = require("./connection");

async function publish({ queueExchange, queueRoutingKey, payload, headers = {} }) {
  
  const channel = await getChannel();

  await channel.publish(
    queueExchange,
    queueRoutingKey,
    Buffer.from(JSON.stringify({ ...payload })),
    { persistent: true, headers: { "x-retry-count": 0 , ...headers } }
  );
}

module.exports = { publish };