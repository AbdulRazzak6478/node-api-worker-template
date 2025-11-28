const amqp = require("amqplib");
const envConfig = require("../config/env.config");
let channel = null;

async function getChannel() {
    if (channel) { return channel };

    const connection = await amqp.connect(envConfig.RABBITMQ_URL);
    channel = await connection.createChannel();
    return channel;
}

module.exports = { getChannel };