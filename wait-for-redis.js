const net = require('net');

const host = process.env.REDIS_HOST || '127.0.0.1';
const port = Number(process.env.REDIS_PORT) || 6379;
const timeout = Number(process.env.WAIT_TIMEOUT) || 30000;

function waitForRedis(host, port, timeout) {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    (function attempt() {
      const socket = net.createConnection({ host, port }, () => {
        socket.end();
        resolve();
      });

      socket.on('error', () => {
        socket.destroy();
        if (Date.now() - start > timeout) {
          reject(new Error('Timeout waiting for Redis'));
        } else {
          setTimeout(attempt, 250);
        }
      });
    })();
  });
}

waitForRedis(host, port, timeout)
  .then(() => {
    console.log('Redis is available');
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
