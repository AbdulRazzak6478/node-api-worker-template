const { queueConfig, queueTopology } = require("../config/queue.config")
const { getChannel } = require("./connection");


const setupQueue = async ({ base }) => {

    try {


        const channel = await getChannel();

        const topology = queueTopology[base];

        const config = queueConfig[base];
        // console.log("config : ", config);
        // console.log("topology : ", topology);

        // Default names (can be overridden by 'queue' param)

        const MAIN_EXCHANGE = config?.main?.exchange;
        const MAIN_QUEUE = config?.main?.queue;
        const MAIN_ROUTING_KEY = config?.main?.routingKey;

        // DLQ names
        const DLQ_EXCHANGE = config?.dlq?.exchange;
        const DLQ_QUEUE = config?.dlq?.queue;
        const DLQ_ROUTING_KEY = config?.dlq?.routingKey;

        // Delay queue names
        const DELAY_EXCHANGE = config?.delay?.exchange;
        const DELAY_QUEUE = config?.delay?.queue;
        const DELAY_ROUTING_KEY = config?.delay?.routingKey;

        /* ------------------------------------
         * 1) MAIN Exchange + Queue
         * ------------------------------------*/
        if (topology.main?.exchange) {
            await channel.assertExchange(MAIN_EXCHANGE, "direct", { durable: true });
        }


        if (topology?.main?.queue) {
            const queueOptions = {
                durable: true
            };

            // Bind DLQ to main queue if DLQ enabled
            if (topology?.dlq) {
                queueOptions.arguments = {
                    "x-dead-letter-exchange": DLQ_EXCHANGE,
                    "x-dead-letter-routing-key": DLQ_ROUTING_KEY
                };
            }

            await channel.assertQueue(MAIN_QUEUE, queueOptions);
            await channel.bindQueue(MAIN_QUEUE, MAIN_EXCHANGE, MAIN_ROUTING_KEY);
        }

        /* ------------------------------------
         * 2) RETRY QUEUES (TTL-based)
         * ------------------------------------*/
        if (topology?.retries?.length > 0) {

            for (const retry of config.retries) {

                const RETRY_EXCHANGE = retry?.exchange;
                const RETRY_QUEUE = retry?.queue;
                const RETRY_ROUTING_KEY = retry?.routingKey;

                // Retry exchange
                await channel.assertExchange(RETRY_EXCHANGE, "direct", { durable: true });

                // Retry queue with TTL + DLX → main exchange
                await channel.assertQueue(RETRY_QUEUE, {
                    durable: true,
                    messageTtl: retry.delay,
                    deadLetterExchange: MAIN_EXCHANGE,
                    deadLetterRoutingKey: MAIN_ROUTING_KEY,
                });

                await channel.bindQueue(RETRY_QUEUE, RETRY_EXCHANGE, RETRY_ROUTING_KEY);
            }
        }

        /* ------------------------------------
         * 3) DELAY QUEUE / DELAY EXCHANGE
         * ------------------------------------*/
        if (topology.delayQueue) {
            await channel.assertExchange(DELAY_EXCHANGE, "x-delayed-message", {
                durable: true,
                arguments: { "x-delayed-type": "direct" }
            });

            await channel.assertQueue(DELAY_QUEUE, { durable: true });
            await channel.bindQueue(DELAY_QUEUE, DELAY_EXCHANGE, DELAY_ROUTING_KEY);

        }

        /* ------------------------------------
         * 4) DLQ (dead-letter queue)
         * ------------------------------------*/
        if (topology?.dlq) {
            await channel.assertExchange(DLQ_EXCHANGE, "direct", { durable: true });
            await channel.assertQueue(DLQ_QUEUE, { durable: true });
            await channel.bindQueue(DLQ_QUEUE, DLQ_EXCHANGE, DLQ_ROUTING_KEY);
        }

        return channel;
    } catch (error) {
        throw new Error(`Setup Queue : ${base} - ${error?.message}`);
    }
}

module.exports = { setupQueue };


