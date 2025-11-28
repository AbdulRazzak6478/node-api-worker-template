const { queueBaseKeys } = require("../config/queue.config");
const queues = require("../queues");
const { getChannel } = require("./connection");

async function consume({ base, queue, handler }) {
  const channel = await getChannel(); // get the RabbitMQ channel

  // Ensure the queue is set up before consuming messages

  if (!Object.keys(queueBaseKeys).includes(base)) {
    throw new Error(`Invalid base queue name : ${base}`)
  }
  await queues[base]?.setup();

  channel.prefetch(1); // process one message at a time

  channel.consume(queue, async (msg) => {
    const data = JSON.parse(msg.content.toString()); // parse the message content


    try {
      await handler({ data, headers: msg.properties.headers || {} }); // process the message using the provided handler function
      channel.ack(msg); // acknowledge message as processed so it can be removed from the queue
    } catch (err) {
      console.error("Consumer error:", err?.message);
      channel.nack(msg, false, false); // this is to avoid requeueing the message
    }
  });
}

module.exports = { consume };