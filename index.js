const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
    host: '144.31.46.17',
    port: 10925,
    username: 'PIPIMC_BOT',
    version: '1.21.1', // Giao thức tương thích 1.21.11
    physicsEnabled: false, // Tắt vật lý để bot đứng im
    checkTimeoutInterval: 120000
});

bot.on('spawn', () => {
    console.log('Bot_Pipi đã vào game thành công tại IP mới!');
});

bot.on('end', (reason) => {
    console.log(`Bot bị văng (Lý do: ${reason}). Đang đợi 90s để kết nối lại...`);
    setTimeout(() => {
        process.exit(1); // Để Railway khởi động lại tiến trình
    }, 90000);
});

bot.on('error', (err) => {
    console.log('Lỗi kết nối:', err.message);
});
