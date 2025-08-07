const redis = require('redis')

// create a Redis client that will connect to localhost:6379
const client = redis.createClient({
    host: 'localhost',
    port: 6379,
})

// log any Redis-level errors
client.on('error', (error) =>
    console.log('Redis client error occured', error)
)

// main demo: Pub/Sub, Transactions, Pipelining, Batch ops, Perf test
async function testAdditionalFeatures() {
    try {
        await client.connect()

        /* --------------  1. Publish / Subscribe  -----------------
        // create a second connection for subscribing
        const subsriber = client.duplicate()
        await subsriber.connect()

        // listen for messages on 'dummy-channel'
        await subsriber.subscribe('dummy-channel', (message, channel) => {
            console.log(`Received message from ${channel}: ${message}`)
        })

        // publish two test messages
        await client.publish('dummy-channel', 'Some dummy data from publisher')
        await client.publish('dummy-channel', 'Some new message again from publisher')

        // wait 3 seconds so the subscriber can print messages
        await new Promise((resolve) => setTimeout(resolve, 3000))

        // close the subscriber connection
        await subsriber.quit()
        ----------------------------------------------------------- */

        /* --------------  2. Transactions (MULTI/EXEC)  -----------
        const multi = client.multi()

        // queue commands inside the transaction
        multi.set('key-transaction1', 'value1')
        multi.set('key-transaction2', 'value2')
        multi.get('key-transaction1')
        multi.get('key-transaction2')

        // execute the transaction atomically
        const results = await multi.exec()
        console.log(results)   // -> [ 'OK', 'OK', 'value1', 'value2' ]
        ----------------------------------------------------------- */

        /* --------------  3. Pipelining  --------------------------
        // same API as MULTI; just send many commands at once
        const pipeline = client.multi()
        pipeline.set('key-pipeline1', 'value1')
        pipeline.set('key-pipeline2', 'value2')
        pipeline.get('key-pipeline1')
        pipeline.get('key-pipeline2')

        const pipelineresults = await pipeline.exec()
        console.log(pipelineresults)
        ----------------------------------------------------------- */

        /* --------------  4. Batch Insert Example  -----------------
        const pipelineOne = client.multi()

        // set 1000 keys in one pipeline
        for (let i = 0; i < 1000; i++) {
            pipeline.set(`user:${i}:action`, `Action ${i}`)
        }

        await pipelineOne.exec()
        ----------------------------------------------------------- */

        /* --------------  5. Money Transfer Example  --------------
        const dummyExample = client.multi()
        // decrease balance from one account
        multi.decrBy('account:1234:balance', 100)
        // increase balance in another account
        multi.incrBy('account:0000:balance', 100)

        const finalresults = await multi.exec()
        ----------------------------------------------------------- */

        /* --------------  6. Cart Update Example  -----------------
        const cartExample = client.multi()
        // increment item count and total price atomically
        multi.hIncrBy('cart:1234', 'item_count', 1)
        multi.hIncrBy('cart:1234', 'total_price', 10)

        await multi.exec()
        ----------------------------------------------------------- */

        /* --------------  7. Performance Comparison --------------- */
        console.log('Performance test')

        // 7-a) 1000 individual SETs (no pipelining)
        console.time('without pipelining')
        for (let i = 0; i < 1000; i++) {
            await client.set(`user${i}`, `user_value${i}`)
        }
        console.timeEnd('without pipelining')

        // 7-b) 1000 SETs in one pipeline
        console.time('with pipelining')
        const bigPipeline = client.multi()
        for (let i = 0; i < 1000; i++) {
            bigPipeline.set(`user_pipeline_key${i}`, `user_pipeline_value${i}`)
        }
        await bigPipeline.exec()
        console.timeEnd('with pipelining')

    } catch (e) {
        console.log(e)
    } finally {
        await client.quit()   // always close the connection
    }
}

testAdditionalFeatures()