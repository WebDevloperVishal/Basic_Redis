const redis = require('redis');

// connect to Redis on localhost:6379
const client = redis.createClient({
  socket: { host: 'localhost', port: 6379 }
});

// log any connection errors
client.on('error', err => console.error('Redis client error:', err));

// demo of basic Redis data structures
async function redisDataStructures() {
  try {
    await client.connect();

    /* ---------- 1. SIMPLE STRING ---------- */
    // await client.set('user:name', 'Aryan Sanam');
    // console.log('name ->', await client.get('user:name'));

    /* ---------- 2. MULTI-STRING (MSET / MGET) ---------- */
    // store several fields at once
    await client.mSet([
      'user:email', 'Aryan@gmail.com',
      'user:age',   '26',
      'user:country','India'
    ]);

    // fetch them in one round-trip
    const [email, age, country] = await client.mGet([
      'user:email', 'user:age', 'user:country'
    ]);
    // console.log({ email, age, country });

    /* ---------- 3. LIST (LPUSH / LRANGE / LPOP) ---------- */
    // await client.lPush('notes', ['note 1', 'note 2', 'note 3']);
    // console.log('all notes ->', await client.lRange('notes', 0, -1));

    // const firstNote = await client.lPop('notes');
    // console.log('popped note ->', firstNote);

    // console.log('remaining notes ->', await client.lRange('notes', 0, -1));

    /* ---------- 4. SET (SADD / SMEMBERS / SISMEMBER / SREM) ---------- */
    // await client.sAdd('user:nickName', ['john', 'varun', 'xyz']);
    // console.log('nicknames ->', await client.sMembers('user:nickName'));

    // console.log('is "varun" a nickname?', await client.sIsMember('user:nickName', 'varun'));

    // await client.sRem('user:nickName', 'xyz');
    // console.log('after removal ->', await client.sMembers('user:nickName'));

    /* ---------- 5. SORTED SET (ZADD / ZRANGE / ZRANK / ZREM) ---------- */
    // await client.zAdd('cart', [
    //   { score: 100, value: 'Cart 1' },
    //   { score: 150, value: 'Cart 2' },
    //   { score:  10, value: 'Cart 3' }
    // ]);

    // console.log('cart items ->', await client.zRange('cart', 0, -1));

    // console.log('items + scores ->', await client.zRangeWithScores('cart', 0, -1));

    // console.log('rank of "Cart 2" ->', await client.zRank('cart', 'Cart 2'));

    /* ---------- 6. HASH (HSET / HGET / HGETALL / HDEL) ---------- */
    // store object-like data for product id 1
    await client.hSet('product:1', {
      name:        'Product 1',
      description: 'product one description',
      rating:      '5'
    });

    // fetch single field
    const rating = await client.hGet('product:1', 'rating');
    console.log('rating ->', rating);

    // fetch entire object
    const product = await client.hGetAll('product:1');
    console.log('full product ->', product);

    // delete one field
    await client.hDel('product:1', 'rating');

    // verify deletion
    console.log('after delete ->', await client.hGetAll('product:1'));

  } catch (err) {
    console.error(err);
  } finally {
    await client.quit();   // always close the connection
  }
}

redisDataStructures();