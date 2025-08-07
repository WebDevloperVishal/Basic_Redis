const Redis = require('ioredis');

const redis = new Redis(); // create a new Redis client instance

// demo function using async/await to interact with Redis
async function ioRedisDemo() {
    try {
        // store the string 'value' at key 'key'
        await redis.set('key', 'value');
        // retrieve and log the value stored at key 'key'
        const val = await redis.get('key');
        console.log(val); // expected output: 'value'
        
    } catch (e) {
        // log any error that occurs during Redis operations
        console.error(e);
    } finally {
        // close the Redis connection when done
        redis.quit();
    }
}

// run the demo
ioRedisDemo();