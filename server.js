const redis = require('redis');

// connect to local Redis server
const client = redis.createClient({
    host: 'localhost',
    port: 6379
});

// listen for connection errors
client.on('error', (err) => console.log('Redis error:', err));

// quick demo
async function demo() {
    try {
        await client.connect();               // open connection
        console.log('Connected ✅');

        // 1. save a name
        await client.set('name', 'Aryan');

        // 2. read it
        const name = await client.get('name');
        console.log('Name:', name);           // → Aryan

        // 3. delete it
        await client.del('name');
        console.log('After delete:', await client.get('name')); // → null

        // 4. counters
        await client.set('count', 100);
        console.log('Increment:', await client.incr('count'));  // 101
        console.log('Decrement:', await client.decr('count'));  // 100
        console.log('Final:', await client.decr('count'));      // 99
    } catch (e) {
        console.log('Connection failed ❌');
    } finally {
        await client.quit();                  // close connection
    }
}

demo();