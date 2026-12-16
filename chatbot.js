/*
 * BelajarBeliRumah guided chatbot (no AI, no cost)
 * ------------------------------------------------------------------
 * - Tap-to-answer topics + recognises common typed questions
 * - English, Bahasa Melayu and Chinese (follows the visitor; can switch)
 * - "Book" / "Register" buttons open the page's own booking & seminar popups
 * - Anything it can't answer goes to WhatsApp
 *
 * To change an answer: edit the text in T below (en / ms / zh).
 * To teach it new words: add them to INTENTS further down.
 */
(function () {
  "use strict";

  /* ======================= TEXT ======================= */
  const T = {
    en: {
      title: "BelajarBeliRumah", status: "Replies instantly",
      hello: "Hi! 👋 I'm the BelajarBeliRumah assistant.\nWhat brings you here today?",
      placeholder: "Type your question…", send: "Send",
      menuTitle: "Pick a topic, or type your question:",
      disclaimer: "Automated assistant · education, not financial advice",
      m: { ownStay: "🏠 Buy my first home", investment: "💰 Invest in property", sublet: "🔑 Sublet / rental income",
           loan: "😅 My loan was rejected", consult: "📅 FREE consultation", seminar: "🎤 FREE seminar",
           prices: "💳 Programs", learn: "📘 Learn the basics (DSR, CCRIS…)", faq: "❓ Other questions", human: "💬 Talk to our team" },
      b: { book: "Book my FREE consultation", seminar: "Register Free", programs: "See the programs", menu: "Back to menu",
           ownStay: "Start My Home Journey", investment: "Start Investing Smarter", sublet: "Explore Subletting",
           plan: "Ask about the Personal Plan", wa: "Chat on WhatsApp", map: "Open in Google Maps", calc: "Try the FREE calculator", learn: "Open the beginner's guide", stories: "Watch client stories" },
      a: {
        ownStay: "**Own Stay · 6-month program**\nBuy Smart. Live Happy. Your dream home shouldn't become your financial nightmare.\n\n🎯 **Goal:** pay less interest, own your home sooner.\n\n**Your roadmap:** Check profile & loan eligibility → Comfortable monthly payment → Find your right home → Book your property → Collect your keys → Renovate → Move in!\n\nWe meet every 2 weeks (2 sessions a month).",
        investment: "**Investment · 6-month program**\nMake Money, Not Mistakes. Find property deals that make financial sense, not just look good.\n\n🎯 **Goal:** build rental income or long-term profit.\n\n**Your roadmap:** Check profile & loan eligibility → Know your risk level → Find your investment property → Book → Collect your keys → Renovate & prepare → Start renting out.\n\nWe meet every 2 weeks (2 sessions a month).",
        sublet: "**Sublet · 3-month program**\nRent Smart. Earn Smarter. Learn how to earn from renting out rooms, even without owning a house.\n\n🎯 **Goal:** build monthly rental income.\n\nTwo ways to start:\n• **With capital:** check your budget → find the right property → secure it → keys → renovation support → find tenants → track income\n• **Zero money down:** we start with a ready angel investor and plan their returns, then the same steps.",
        loan: "You say YES, bank say NO? 😅 Don't simply apply again.\n\nOur **Personal Plan (Do it yourself, DIY)** shows what's holding your loan application back and what to improve next, as a step-by-step plan from where you are today.\n\nNo magic approval, just a clearer action plan. Not sure yet? Start with the FREE consultation.",
        consult: "Our **FREE 30-minute consultation** (1:1 coaching):\n• 15 minutes: you share your situation\n• 15 minutes: advice on your best next step\n\nOnline, FREE, no hidden fee. Pick a date and time, and we'll confirm your slot by email and WhatsApp. Limited monthly slots.",
        seminar: "**FREE Property Seminar (2 hours)** · Online · {date}\n\nLearn how to buy your first property with a purpose. Register free and you'll get a confirmation by email and WhatsApp, plus our WhatsApp community link. No payment needed.",
        prices: "Here's how we can help:\n\n• **FREE:** 30-min consultation (1:1 coaching)\n• **Personal Plan** (Do it yourself, DIY)\n• **Full workshops** (Done with you, DWY)\n   – Own Stay · 6 months\n   – Investment · 6 months\n   – Sublet · 3 months\n\nFees depend on your situation, so we don't put one price for everyone lah. Book the **FREE consultation** first: we check your profile, then recommend what really fits you. No pressure one.",
        faqTitle: "Common questions:",
        human: "Sure! Tap below to chat with our team on WhatsApp. 😊",
        fallback: "Hmm, I'm not sure about that one 🤔\nOur team can answer it on WhatsApp, or pick a topic below.",
        location: "📍 Unit 813, Level 8, Block B, Kelana Square, No. 17, Jalan SS7/26, Kelana Jaya, 47301 Petaling Jaya, Selangor.\n\nOur consultations and seminar are online, so you can join from anywhere."
      },
      x: {
        learnDsr: "**DSR (Debt Service Ratio)** is how much of your take-home pay goes to loan payments each month. Banks check it first.\n\n**DSR = (all monthly loan payments + new house payment) ÷ take-home pay × 100%**\n\nExample: RM5,000 take-home, RM2,450 in loans (car, PTPTN, credit card and the new house) = **49%**.\n\n• Below 40%: healthy\n• 40–60%: usually OK, but tight\n• Above 60–70%: most banks will likely say no\n\nWant us to check yours properly? Book a **FREE consultation** 👇",
        learn: "Good one to learn before you buy! 📘 We explain all this in simple words (DSR, upfront cash, CCRIS & CTOS, the buying steps) in our **FREE seminar**, and we check your own numbers in the **FREE consultation**.",
        legit: "Good question, always check first! 👍\n\n• Our coach is **Mok Chin Yoong**, who guides buyers from profile check all the way to their keys.\n• We have a real office: Unit 813, Level 8, Block B, Kelana Square, Kelana Jaya, Petaling Jaya.\n• You can see our videos on TikTok, Instagram, YouTube and Facebook (@mokchin.belajarbelirumah).\n• Watch real Zoom sessions with our clients in the **Client Stories** section of this page.\n• Payments go through secure online payment, with a receipt to your email.\n\nBest of all, you can meet us first in the **FREE consultation**, no obligation, and decide for yourself.",
        eligibility: "It depends on your income, your existing commitments (car loan, PTPTN, credit cards…) and your credit record (CCRIS/CTOS). Banks look at all of these together.\n\nWe check this with you properly in the **FREE consultation**, or step by step in our **Personal Plan**. No guessing.",
        online: "Yes, all our consultations, coaching sessions and the seminar are **online** (video call), so you can join from anywhere in Malaysia.",
        guarantee: "We're honest: results vary by your profile, the market and your effort, so we can't promise loan approval or profits. This is education and coaching, not financial advice. What we do promise is a clear, step-by-step plan and guidance all the way.",
        join: "Two easy ways to start:\n• **FREE 30-min consultation:** pick a date and time, 1 minute to book\n• **FREE 2-hour seminar:** register with your name, WhatsApp and email\n\nBoth are FREE.",
        thanks: "You're welcome! 😊 Anything else I can help with?",
        ok: "Great! Whenever you're ready, the FREE consultation is the best first step. 😊",
        bye: "Thanks for stopping by! See you soon. 👋",
        bot: "I'm an automated assistant 🤖 I can answer common questions. For anything personal, our team is one tap away on WhatsApp.",
        also: "Also: ",
        priceOf: {
          ownStay: "Fees depend on your situation lah, so we share them in the **FREE consultation** after we check your profile. No pressure, no hard selling.",
          investment: "Fees depend on your situation lah, so we share them in the **FREE consultation** after we check your profile. No pressure, no hard selling.",
          sublet: "Fees depend on your situation lah, so we share them in the **FREE consultation** after we check your profile. No pressure, no hard selling.",
          loan: "Fees depend on your situation lah, so we share them in the **FREE consultation** after we check your profile. No pressure, no hard selling."
        }
      },
      faq: {
        pay: ["How do I pay?", "Easy lah. After your **FREE consultation**, if you decide to join, we send you a secure payment link. Your receipt and WhatsApp group link then arrive by email."],
        sessions: ["How often are the sessions?", "Not every week! We meet once every 2 weeks, so you'll have 2 sessions a month, with time to take action in between."],
        free: ["Is the consultation really FREE?", "Yes, really FREE. No hidden fee. Just 30 minutes to understand your situation and explore your next step. Limited slots each month."],
        which: ["Own Stay, Investment or Sublet?", "Want a home to live in? **Own Stay**. Want rental income or profit? **Investment**. Want to earn from renting out rooms without owning a property? **Sublet**. Still blur? Book the FREE consultation and let's figure it out leh."],
        dwy: ["1:1, DIY, DWY? What's the difference?", "**1:1 Coaching (FREE):** a 30-minute one-on-one session to understand your situation.\n**Do It Yourself, DIY:** we build your personal plan, you carry it out at your own pace.\n**Done With You, DWY:** full workshops where we walk the journey with you, every 2 weeks."],
        location: ["Where are you located?", null]
      }
    },

    ms: {
      title: "BelajarBeliRumah", status: "Balas serta-merta",
      hello: "Hi! 👋 Saya pembantu BelajarBeliRumah.\nApa yang boleh saya bantu hari ni?",
      placeholder: "Taip soalan anda…", send: "Hantar",
      menuTitle: "Pilih topik, atau taip soalan anda:",
      disclaimer: "Pembantu automatik · pendidikan, bukan nasihat kewangan",
      m: { ownStay: "🏠 Beli rumah pertama", investment: "💰 Pelaburan hartanah", sublet: "🔑 Sublet / pendapatan sewa",
           loan: "😅 Loan saya ditolak", consult: "📅 Konsultasi PERCUMA", seminar: "🎤 Seminar PERCUMA",
           prices: "💳 Program", learn: "📘 Belajar asas (DSR, CCRIS…)", faq: "❓ Soalan lain", human: "💬 Cakap dengan team kami" },
      b: { book: "Tempah konsultasi PERCUMA", seminar: "Daftar Percuma", programs: "Lihat program", menu: "Kembali ke menu",
           ownStay: "Mula Perjalanan Rumah", investment: "Mula Melabur Bijak", sublet: "Terokai Sublet",
           plan: "Tanya pasal Pelan Peribadi", wa: "Chat di WhatsApp", map: "Buka di Google Maps", calc: "Cuba kalkulator PERCUMA", learn: "Buka panduan pemula", stories: "Tengok cerita klien" },
      a: {
        ownStay: "**Own Stay · program 6 bulan**\nBeli Bijak. Hidup Gembira. Rumah idaman tak sepatutnya jadi beban kewangan.\n\n🎯 **Matlamat:** bayar kurang faedah, miliki rumah lebih awal.\n\n**Roadmap anda:** Semak profil & kelayakan loan → Bayaran bulanan yang selesa → Cari rumah yang sesuai → Booking → Ambil kunci → Renovate → Masuk rumah!\n\nKita jumpa setiap 2 minggu (2 sesi sebulan).",
        investment: "**Investment · program 6 bulan**\nBuat Duit, Bukan Buat Silap. Cari hartanah yang masuk akal dari segi kewangan, bukan sekadar cantik.\n\n🎯 **Matlamat:** bina pendapatan sewa atau keuntungan jangka panjang.\n\n**Roadmap anda:** Semak profil & kelayakan loan → Kenal tahap risiko → Cari hartanah pelaburan → Booking → Ambil kunci → Renovate & sedia → Mula sewakan.\n\nKita jumpa setiap 2 minggu (2 sesi sebulan).",
        sublet: "**Sublet · program 3 bulan**\nSewa Bijak. Untung Lebih. Belajar jana pendapatan dengan menyewakan bilik, walaupun tanpa memiliki rumah.\n\n🎯 **Matlamat:** bina pendapatan sewa bulanan.\n\nDua cara untuk mula:\n• **Dengan modal:** semak bajet → cari hartanah → dapatkan unit → ambil kunci → sokongan renovate → cari penyewa → pantau pendapatan\n• **Tanpa modal:** kita mula dengan angel investor dan rancang pulangan mereka, kemudian langkah yang sama.",
        loan: "Anda kata YES, bank kata NO? 😅 Jangan terus apply lagi.\n\n**Pelan Peribadi (Do it yourself, DIY)** tunjukkan apa yang menghalang permohonan loan anda dan apa yang perlu diperbaiki, dalam pelan langkah demi langkah dari kedudukan anda sekarang.\n\nBukan kelulusan ajaib, tapi pelan tindakan yang lebih jelas. Masih ragu? Mula dengan konsultasi PERCUMA.",
        consult: "**Konsultasi PERCUMA 30 minit** (1:1 coaching):\n• 15 minit: anda kongsi situasi anda\n• 15 minit: nasihat untuk langkah seterusnya\n\nOnline, PERCUMA, tiada caj tersembunyi. Pilih tarikh dan masa, dan kami akan sahkan slot anda melalui email dan WhatsApp. Slot terhad setiap bulan.",
        seminar: "**Seminar Hartanah PERCUMA (2 jam)** · Online · {date}\n\nBelajar cara beli hartanah pertama dengan tujuan yang jelas. Daftar percuma dan anda akan terima pengesahan melalui email dan WhatsApp, serta link komuniti WhatsApp kami. Tiada bayaran.",
        prices: "Ini cara kami boleh bantu:\n\n• **PERCUMA:** konsultasi 30 minit (1:1 coaching)\n• **Pelan Peribadi** (Do it yourself, DIY)\n• **Workshop penuh** (Done with you, DWY)\n   – Own Stay · 6 bulan\n   – Investment · 6 bulan\n   – Sublet · 3 bulan\n\nYuran bergantung pada situasi korang, jadi kami tak letak satu harga untuk semua. Tempah **konsultasi PERCUMA** dulu: kami semak profil, lepas tu cadangkan apa yang betul-betul sesuai. Takde paksa.",
        faqTitle: "Soalan lazim:",
        human: "Boleh! Tekan di bawah untuk chat dengan team kami di WhatsApp. 😊",
        fallback: "Hmm, saya kurang pasti tentang itu 🤔\nTeam kami boleh jawab di WhatsApp, atau pilih topik di bawah.",
        location: "📍 Unit 813, Level 8, Block B, Kelana Square, No. 17, Jalan SS7/26, Kelana Jaya, 47301 Petaling Jaya, Selangor.\n\nKonsultasi dan seminar kami dibuat secara online, jadi anda boleh sertai dari mana-mana."
      },
      x: {
        learnDsr: "**DSR (Debt Service Ratio)** ialah berapa banyak gaji bersih anda digunakan untuk bayar loan setiap bulan. Bank semak ini dulu.\n\n**DSR = (semua bayaran loan bulanan + bayaran rumah baru) ÷ gaji bersih × 100%**\n\nContoh: gaji bersih RM5,000, loan RM2,450 (kereta, PTPTN, kad kredit dan rumah baru) = **49%**.\n\n• Bawah 40%: sihat\n• 40–60%: biasanya OK, tapi ketat\n• Atas 60–70%: kebanyakan bank mungkin tolak\n\nNak kami semak DSR korang? Tempah **konsultasi PERCUMA** 👇",
        learn: "Bagus belajar dulu sebelum beli! 📘 Kami terangkan semua ni dengan mudah (DSR, duit tunai awal, CCRIS & CTOS, langkah membeli) dalam **seminar PERCUMA**, dan semak nombor korang sendiri dalam **konsultasi PERCUMA**.",
        legit: "Soalan bagus, memang patut semak dulu! 👍\n\n• Coach kami ialah **Mok Chin Yoong**, yang membimbing pembeli dari semakan profil hingga ambil kunci.\n• Kami ada pejabat sebenar: Unit 813, Level 8, Block B, Kelana Square, Kelana Jaya, Petaling Jaya.\n• Video kami ada di TikTok, Instagram, YouTube dan Facebook (@mokchin.belajarbelirumah).\n• Tengok sesi Zoom sebenar dengan klien kami di bahagian **Cerita Klien** dalam page ni.\n• Bayaran dibuat melalui sistem pembayaran online yang selamat, dengan resit ke email anda.\n\nPaling penting, anda boleh jumpa kami dulu dalam **konsultasi PERCUMA**, tiada komitmen, dan buat keputusan sendiri.",
        eligibility: "Bergantung pada pendapatan anda, komitmen sedia ada (loan kereta, PTPTN, kad kredit…) dan rekod kredit (CCRIS/CTOS). Bank tengok semua ini sekali.\n\nKami semak dengan teliti dalam **konsultasi PERCUMA**, atau langkah demi langkah dalam **Pelan Peribadi** kami. Tak perlu teka-teka.",
        online: "Ya, semua konsultasi, sesi coaching dan seminar dibuat secara **online** (video call), jadi anda boleh sertai dari mana-mana di Malaysia.",
        guarantee: "Kami jujur: hasil bergantung pada profil anda, pasaran dan usaha anda, jadi kami tak boleh janji kelulusan loan atau keuntungan. Ini pendidikan dan coaching, bukan nasihat kewangan. Yang kami janji: pelan yang jelas, langkah demi langkah, dan bimbingan sepanjang jalan.",
        join: "Dua cara mudah untuk mula:\n• **Konsultasi PERCUMA 30 minit:** pilih tarikh dan masa, 1 minit sahaja\n• **Seminar PERCUMA 2 jam:** daftar dengan nama, WhatsApp dan email\n\nKedua-duanya PERCUMA.",
        thanks: "Sama-sama! 😊 Ada apa-apa lagi saya boleh bantu?",
        ok: "Bagus! Bila dah ready, konsultasi PERCUMA ialah langkah pertama terbaik. 😊",
        bye: "Terima kasih singgah! Jumpa lagi. 👋",
        bot: "Saya pembantu automatik 🤖 Saya boleh jawab soalan biasa. Untuk soalan peribadi, team kami sedia di WhatsApp.",
        also: "Juga: ",
        priceOf: {
          ownStay: "Yuran bergantung pada situasi korang, jadi kami kongsi dalam **konsultasi PERCUMA** lepas semak profil. Takde paksa, takde hard selling.",
          investment: "Yuran bergantung pada situasi korang, jadi kami kongsi dalam **konsultasi PERCUMA** lepas semak profil. Takde paksa, takde hard selling.",
          sublet: "Yuran bergantung pada situasi korang, jadi kami kongsi dalam **konsultasi PERCUMA** lepas semak profil. Takde paksa, takde hard selling.",
          loan: "Yuran bergantung pada situasi korang, jadi kami kongsi dalam **konsultasi PERCUMA** lepas semak profil. Takde paksa, takde hard selling."
        }
      },
      faq: {
        pay: ["Macam mana nak bayar?", "Senang je. Lepas **konsultasi PERCUMA**, kalau korang nak join, kami hantar link bayaran yang selamat. Resit dan link group WhatsApp akan sampai melalui email."],
        sessions: ["Berapa kerap sesi?", "Bukan setiap minggu! Kita jumpa setiap 2 minggu, jadi 2 sesi sebulan, dengan masa untuk ambil tindakan di antaranya."],
        free: ["Konsultasi betul-betul PERCUMA?", "Ya, betul-betul PERCUMA. Takde caj tersembunyi. Hanya 30 minit untuk faham situasi anda dan langkah seterusnya. Slot terhad setiap bulan."],
        which: ["Own Stay, Investment atau Sublet?", "Nak rumah untuk duduk? **Own Stay**. Nak pendapatan sewa atau untung? **Investment**. Nak jana pendapatan dengan sewakan bilik tanpa memiliki rumah? **Sublet**. Masih blur? Tempah konsultasi PERCUMA dan kita fikir sama-sama."],
        dwy: ["1:1, DIY, DWY? Apa bezanya?", "**1:1 Coaching (PERCUMA):** sesi 30 minit seorang-seorang untuk faham situasi anda.\n**Do It Yourself, DIY:** kami bina pelan peribadi, anda laksanakan ikut masa sendiri.\n**Done With You, DWY:** workshop penuh di mana kami bimbing anda, setiap 2 minggu."],
        location: ["Di mana lokasi anda?", null]
      }
    },

    zh: {
      title: "BelajarBeliRumah", status: "即时回复",
      hello: "你好！👋 我是 BelajarBeliRumah 小助手。\n今天想了解什么呢？",
      placeholder: "输入你的问题…", send: "发送",
      menuTitle: "选择一个话题，或直接输入问题：",
      disclaimer: "自动助手 · 教育用途，并非理财建议",
      m: { ownStay: "🏠 买第一间自住房", investment: "💰 产业投资", sublet: "🔑 分租 / 租金收入",
           loan: "😅 贷款被拒", consult: "📅 免费咨询", seminar: "🎤 免费讲座",
           prices: "💳 配套", learn: "📘 基础知识（DSR、CCRIS…）", faq: "❓ 其他问题", human: "💬 联系我们团队" },
      b: { book: "预约免费咨询", seminar: "免费报名", programs: "查看配套", menu: "返回菜单",
           ownStay: "开始我的购房之旅", investment: "开始聪明投资", sublet: "了解分租",
           plan: "了解个人计划", wa: "WhatsApp 联系", map: "在 Google Maps 打开", calc: "试试免费计算器", learn: "打开新手指南（英文/马来文）", stories: "看看学员分享" },
      a: {
        ownStay: "**自住配套 · 6个月课程**\n聪明买房，快乐生活。你的梦想之家不应该变成财务负担。\n\n🎯 **目标：**少付利息，更早拥有自己的家。\n\n**你的路线图：**检查个人资料与贷款资格 → 找出舒适的月供 → 找到合适的房子 → 订房 → 拿钥匙 → 装修 → 入住！\n\n每2周见一次（每月2堂）。",
        investment: "**投资配套 · 6个月课程**\n赚钱，不犯错。找到真正合理的投资产业，而不只是外表好看。\n\n🎯 **目标：**建立租金收入或长期回报。\n\n**你的路线图：**检查个人资料与贷款资格 → 了解你的风险承受度 → 找投资产业 → 订房 → 拿钥匙 → 装修与准备 → 开始出租。\n\n每2周见一次（每月2堂）。",
        sublet: "**分租配套 · 3个月课程**\n聪明租，赚更多。学习如何靠出租房间赚钱，即使你还没有房子。\n\n🎯 **目标：**建立每月租金收入。\n\n两种开始方式：\n• **有本金：**检查预算 → 找合适的产业 → 锁定单位 → 拿钥匙 → 装修支持 → 找租客 → 追踪收入\n• **零本金：**从找到天使投资人并规划他们的回报开始，之后步骤相同。",
        loan: "你说YES，银行说NO？😅 先别急着再申请。\n\n我们的 **个人计划（Do it yourself, DIY）**帮你找出贷款申请卡在哪里、下一步该改善什么，从你现在的情况开始一步步规划。\n\n不是保证批准，而是更清楚的行动计划。还不确定？可以先预约免费咨询。",
        consult: "**免费30分钟咨询**（1:1 coaching）：\n• 15分钟：你分享自己的情况\n• 15分钟：给你下一步的建议\n\n线上进行，完全免费，没有隐藏费用。选好日期和时间，我们会通过电邮和WhatsApp确认你的时段。每月名额有限。",
        seminar: "**免费产业讲座（2小时）** · 线上 · {date}\n\n学习如何有目标地买第一间房。免费报名后，你会通过电邮和WhatsApp收到确认，以及我们的WhatsApp社群链接。无需付费。",
        prices: "我们可以这样帮你：\n\n• **免费：**30分钟咨询（1:1 coaching）\n• **个人计划**（Do it yourself, DIY）\n• **完整课程**（Done with you, DWY）\n   – 自住配套 · 6个月\n   – 投资配套 · 6个月\n   – 分租配套 · 3个月\n\n费用要看你的情况，所以我们不会一个价钱套所有人。先预约**免费咨询**：我们看过你的资料后，再推荐真正适合你的方案，没有压力。",
        faqTitle: "常见问题：",
        human: "好的！点击下面用 WhatsApp 联系我们的团队。😊",
        fallback: "嗯，这个问题我不太确定 🤔\n可以通过 WhatsApp 问我们的团队，或选择下面的话题。",
        location: "📍 Unit 813, Level 8, Block B, Kelana Square, No. 17, Jalan SS7/26, Kelana Jaya, 47301 Petaling Jaya, Selangor.\n\n我们的咨询和讲座都在线上进行，在哪里都可以参加。"
      },
      x: {
        learnDsr: "**DSR（偿债比率）**是你每月净收入中用来还贷款的比例。银行会先看这个。\n\n**DSR =（所有每月贷款 + 新房贷款月供）÷ 净收入 × 100%**\n\n例子：净收入 RM5,000，贷款共 RM2,450（车贷、PTPTN、信用卡和新房）= **49%**。\n\n• 40% 以下：健康\n• 40–60%：通常可以，但比较紧\n• 60–70% 以上：多数银行可能不批\n\n想让我们帮你仔细算？预约**免费咨询** 👇",
        learn: "买房前先学习，很好！📘 我们会在**免费讲座**里用简单的话讲解这些（DSR、首期现金、CCRIS 和 CTOS、买房步骤），也会在**免费咨询**里帮你看你自己的数字。",
        legit: "好问题，先查清楚是对的！👍\n\n• 我们的导师是 **Mok Chin Yoong**，从检查个人资料到拿钥匙，全程指导买家。\n• 我们有实体办公室：Unit 813, Level 8, Block B, Kelana Square, Kelana Jaya, Petaling Jaya。\n• 可以在 TikTok、Instagram、YouTube 和 Facebook 看我们的视频（@mokchin.belajarbelirumah）。\n• 在本页的**学员分享**里，可以看到我们和学员的真实 Zoom 课程片段。\n• 付款通过安全的在线支付系统，收据会发到你的电邮。\n\n最重要的是，你可以先通过**免费咨询**认识我们，RM0，没有任何义务，再自己决定。",
        eligibility: "这取决于你的收入、现有的负债（车贷、PTPTN、信用卡等）和信用记录（CCRIS/CTOS）。银行会一起考量这些。\n\n我们会在**免费咨询**里帮你仔细检查，或在**个人计划**里一步步规划。不用靠猜。",
        online: "是的，我们所有的咨询、课程和讲座都在**线上**进行（视频通话），在马来西亚哪里都可以参加。",
        guarantee: "老实说：结果取决于你的个人条件、市场和你的努力，所以我们不能保证贷款批准或回报。这是教育和辅导，并非理财建议。我们能保证的是清楚的步骤计划和全程指导。",
        join: "两个简单的开始方式：\n• **免费30分钟咨询：**选好日期时间，1分钟完成预约\n• **免费2小时讲座：**填写名字、WhatsApp和电邮报名\n\n两者都免费。",
        thanks: "不客气！😊 还有什么可以帮你吗？",
        ok: "好的！准备好的时候，免费咨询是最好的第一步。😊",
        bye: "谢谢你的光临！再见。👋",
        bot: "我是自动助手 🤖 可以回答常见问题。个人问题的话，可以用 WhatsApp 联系我们的团队。",
        also: "还想了解：",
        priceOf: {
          ownStay: "费用要看你的情况，我们会在**免费咨询**里看过你的资料后再说明。没有压力，不硬卖。",
          investment: "费用要看你的情况，我们会在**免费咨询**里看过你的资料后再说明。没有压力，不硬卖。",
          sublet: "费用要看你的情况，我们会在**免费咨询**里看过你的资料后再说明。没有压力，不硬卖。",
          loan: "费用要看你的情况，我们会在**免费咨询**里看过你的资料后再说明。没有压力，不硬卖。"
        }
      },
      faq: {
        pay: ["怎么付款？", "很简单。**免费咨询**之后，如果你决定参加，我们会发安全的付款链接给你。收据和WhatsApp群组链接会发到你的电邮。"],
        sessions: ["多久上一次课？", "不是每周哦！我们每2周见一次，每月2堂，中间有时间去行动。"],
        free: ["咨询真的免费吗？", "是的，完全免费，没有隐藏费用。只需30分钟了解你的情况和下一步。每月名额有限。"],
        which: ["自住、投资还是分租？", "想买房自住？选**自住配套**。想要租金收入或回报？选**投资配套**。想不买房也能靠出租房间赚钱？选**分租配套**。还是不确定？预约免费咨询，我们一起看看。"],
        dwy: ["1:1、DIY、DWY 有什么不同？", "**1:1 Coaching（免费）：**30分钟一对一，了解你的情况。\n**Do It Yourself, DIY：**我们帮你做个人计划，你按自己的节奏执行。\n**Done With You, DWY：**完整课程，每2周陪你一起走完整个过程。"],
        location: ["你们在哪里？", null]
      }
    }
  };

  /* Words that point to each topic (any language, lower-case). Longer matches count more. */
  const INTENTS = {
    loan: ["loan", "reject", "rejected", "bank say no", "bank reject", "kena reject", "ccris", "ctos", "akpk", "blacklist", "rm199", "personal plan",
           "pinjaman", "ditolak", "tolak", "gagal", "tak lulus", "tk lulus", "x lulus", "xlulus", "tak approve", "x approve", "lulus",
           "贷款", "被拒", "拒绝", "批不到", "不批", "银行", "貸款", "拒絕", "銀行"],
    seminar: ["seminar", "webinar", "talk", "free class", "kelas percuma", "ceramah", "讲座", "研讨会", "講座", "研討會"],
    sublet: ["sublet", "sub-let", "subletting", "rent out", "room", "rooms", "tenant", "tenants", "rental income", "zero money", "no money", "no capital",
             "angel investor", "airbnb", "bilik", "sewa", "penyewa", "tanpa modal", "takde modal", "xde modal", "分租", "出租", "房间", "租客", "租金", "房間", "沒錢", "没钱"],
    investment: ["invest", "investment", "investing", "investor", "passive", "capital gain", "profit", "roi", "yield", "cash out",
                 "pelaburan", "labur", "melabur", "pelabur", "untung", "投资", "被动收入", "回报", "投資", "被動收入", "回報"],
    ownStay: ["own stay", "ownstay", "first home", "first house", "first property", "first time buyer", "ftb", "buy house", "buy a house", "buy home",
              "my own home", "dream home", "rumah pertama", "beli rumah", "rumah sendiri", "duduk sendiri", "rumah first", "rumah idaman",
              "rumah mampu milik", "rmm", "pr1ma", "自住", "买房", "第一间", "首购", "买屋", "買房", "第一間", "自己住"],
    consult: ["consult", "consultation", "free session", "appointment", "book a", "booking", "slot", "meet you", "konsultasi", "temujanji", "temu janji",
              "tempah", "jumpa", "咨询", "预约", "諮詢", "預約", "见面"],
    prices: ["价钱", "价格", "多少钱", "收费", "價錢", "價格", "收費", "price", "prices", "pricing", "cost", "how much", "hw much", "fee", "fees", "package", "packages", "program", "programs", "programme",
             "harga", "hrg", "berapa", "brp", "brape", "berape", "kos", "yuran", "pakej", "价格", "多少钱", "费用", "收费", "配套", "價格", "多少錢", "費用"],
    pay: ["pay", "payment", "fpx", "credit card", "installment", "instalment", "bayar", "pembayaran", "ansuran", "付款", "付钱", "分期", "付錢"],
    sessions: ["session", "sessions", "class", "classes", "every week", "how often", "schedule", "kelas", "minggu", "kerap", "jadual",
               "上课", "每周", "多久", "上課", "每週"],
    location: ["where", "location", "address", "office", "alamat", "lokasi", "pejabat", "kat mana", "dekat mana", "地址", "在哪", "哪里", "哪裡"],
    dwy: ["diy", "dwy", "1:1", "one to one", "coaching", "done with you", "do it yourself"],
    which: ["which one", "which program", "difference", "different", "beza", "mana satu", "yang mana", "哪个", "区别", "不同", "哪個", "區別"],
    legit: ["legit", "legitimate", "scam", "scammer", "fraud", "fake", "trust", "trustworthy", "genuine", "reliable", "is this real", "is it real",
            "safe to pay", "real company", "who is the coach", "review", "reviews", "testimonial", "betul ke", "betul tak", "tipu", "penipu", "scam ke",
            "boleh percaya", "boleh dipercayai", "sah ke", "selamat ke", "骗", "骗局", "诈骗", "可靠", "靠谱", "可信", "真的吗", "是真的", "騙", "詐騙", "可靠嗎", "靠譜"],
    learn: ["dsr", "debt service", "what is dsr", "ccris", "ctos", "credit report", "credit score", "stamp duty", "duti setem", "down payment", "downpayment",
            "deposit", "upfront", "deposit rumah", "berapa deposit", "duit muka", "wang pendahuluan", "kos beli rumah", "how much cash", "cash needed", "legal fee", "lawyer fee", "yuran guaman", "yuran peguam", "spa", "mot", "margin of finance", "glossary", "learn", "guide",
            "beginner", "belajar", "panduan", "process", "proses", "steps", "langkah", "how to buy", "cara beli", "首付", "印花税", "律师费", "流程", "步骤", "新手", "學習", "学习"],
    eligibility: ["eligible", "eligibility", "qualify", "afford", "salary", "income", "can i buy", "can i get", "how much loan", "loan amount",
                  "layak", "kelayakan", "gaji", "pendapatan", "mampu", "boleh beli", "资格", "薪水", "收入", "买得起", "資格", "買得起"],
    online: ["online", "zoom", "google meet", "video call", "physical", "face to face", "in person", "offline", "bersemuka", "secara online",
             "线上上课", "网上上课", "线上课", "線上上課", "线上", "网上", "面对面", "實體", "线下", "線上"],
    guarantee: ["guarantee", "guaranteed", "refund", "promise", "confirm approve", "100%", "jamin", "jaminan", "pasti lulus", "保证", "保證", "退款"],
    join: ["join", "register", "sign up", "signup", "how to start", "get started", "start", "daftar", "nak join", "macam mana nak mula", "mula",
           "报名", "参加", "加入", "怎么开始", "報名", "參加"],
    human: ["whatsapp", "wasap", "human", "real person", "agent", "admin", "call me", "call", "contact", "talk to", "speak", "phone",
            "hubungi", "manusia", "orang", "telefon", "联系", "真人", "客服", "电话", "聯繫", "電話"],
    more: ["more", "details", "detail", "tell me more", "explain", "lagi", "lebih lanjut", "terangkan", "详细", "更多", "詳細", "说明"],
    thanks: ["thanks", "thank you", "thank u", "tq", "tqvm", "ty", "terima kasih", "trima kasih", "谢谢", "多谢", "謝謝", "感谢"],
    bye: ["bye", "goodbye", "see you", "jumpa lagi", "selamat tinggal", "再见", "拜拜", "再見"],
    ok: ["ok", "okay", "okey", "alright", "noted", "baik", "orait", "好的", "明白了", "收到"],
    bot: ["are you a bot", "are you bot", "you a bot", "are you human", "are you real", "robot", "awak bot", "ni bot", "机器人", "機器人", "你是谁"]
  };
  // Malay: needs two hints (or one strong one) so English sentences don't switch by accident
  const MALAY_STRONG = /\b(saya|nak|tak|macam mana|berapa|brp|camne|boleh tak|terima kasih|pinjaman|rumah|beli|bila|kenapa|takde|xde|mcm mana|tolong|apa itu|apa tu|maksud|cara)\b/i;
  const MALAY_WEAK = /\b(apa|ni|tu|itu|ada|dengan|untuk|ke|je|lah|kat|dah|blh|nk)\b/gi;
  const CJK = /[㐀-鿿]/;

  /* ======================= STYLE ======================= */
  const css = `
  .bbr-chat-btn{position:fixed;right:22px;bottom:94px;z-index:60;width:58px;height:58px;border-radius:50%;border:0;cursor:pointer;
    background:var(--navy,#0f2547);color:#fff;display:grid;place-items:center;box-shadow:0 10px 24px rgba(0,0,0,.25);transition:transform .2s}
  .bbr-chat-btn:hover{transform:translateY(-2px)}
  .bbr-chat-btn svg{width:26px;height:26px}
  .bbr-chat-btn .dot{position:absolute;top:6px;right:6px;width:12px;height:12px;border-radius:50%;background:var(--gold,#d4a72c);border:2px solid var(--navy,#0f2547)}
  .bbr-chat-tip{position:fixed;right:90px;bottom:104px;z-index:60;background:#fff;color:#0f2547;font:600 13px Inter,system-ui,sans-serif;
    padding:10px 14px;border-radius:14px 14px 4px 14px;box-shadow:0 10px 24px rgba(15,37,71,.18);cursor:pointer;max-width:220px}
  .bbr-chat{position:fixed;right:22px;bottom:94px;z-index:70;width:370px;max-width:calc(100vw - 24px);height:min(600px,calc(100dvh - 120px));
    background:#fff;border-radius:22px;box-shadow:0 30px 70px rgba(11,28,56,.35);display:flex;flex-direction:column;overflow:hidden;
    font-family:Inter,system-ui,sans-serif;color:#1c2433}
  .bbr-chat[hidden],.bbr-chat-tip[hidden]{display:none}
  .bbr-head{background:linear-gradient(135deg,#0f2547,#163463);color:#fff;padding:14px 14px 12px 16px;display:flex;align-items:center;gap:10px}
  .bbr-head img{width:36px;height:36px;border-radius:10px;background:#fff;flex:none}
  .bbr-head .t{flex:1;min-width:0}
  .bbr-head b{display:block;font-family:Poppins,sans-serif;font-size:15px;line-height:1.2}
  .bbr-head small{display:block;font-size:12px;color:#c4cede;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .bbr-head small::before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#25d366;margin-right:6px;vertical-align:1px}
  .bbr-langs{display:flex;gap:4px}
  .bbr-langs button{border:1px solid rgba(255,255,255,.25);background:transparent;color:#c4cede;font:600 11px Inter,sans-serif;border-radius:999px;padding:4px 7px;cursor:pointer}
  .bbr-langs button.on{background:#d4a72c;border-color:#d4a72c;color:#0f2547}
  .bbr-x{border:0;background:rgba(255,255,255,.12);color:#fff;width:30px;height:30px;border-radius:50%;font-size:18px;cursor:pointer;flex:none}
  .bbr-log{flex:1;overflow-y:auto;padding:16px 14px;display:flex;flex-direction:column;gap:10px;background:#f7f4ee}
  .bbr-msg{max-width:88%;padding:10px 13px;border-radius:16px;font-size:14px;line-height:1.5;white-space:pre-line;word-wrap:break-word}
  .bbr-msg.bot{background:#fff;border:1px solid #e9e4d8;border-bottom-left-radius:4px;align-self:flex-start}
  .bbr-msg.me{background:#0f2547;color:#fff;border-bottom-right-radius:4px;align-self:flex-end}
  .bbr-msg b{color:inherit}
  .bbr-msg.bot b{color:#0f2547}
  .bbr-typing{align-self:flex-start;background:#fff;border:1px solid #e9e4d8;border-radius:16px;padding:12px 14px;display:flex;gap:4px}
  .bbr-typing i{width:6px;height:6px;border-radius:50%;background:#b9bfca;animation:bbrb 1s infinite}
  .bbr-typing i:nth-child(2){animation-delay:.15s}.bbr-typing i:nth-child(3){animation-delay:.3s}
  @keyframes bbrb{0%,60%,100%{opacity:.3;transform:none}30%{opacity:1;transform:translateY(-3px)}}
  .bbr-note{font-size:12px;color:#667085;align-self:flex-start;margin:2px 0 -4px 4px}
  .bbr-chips{display:flex;flex-wrap:wrap;gap:6px;align-self:stretch}
  .bbr-chip{border:1.5px solid #e9e4d8;background:#fff;color:#0f2547;font:500 13px Inter,sans-serif;border-radius:999px;padding:8px 12px;cursor:pointer;text-align:left}
  .bbr-chip:hover{border-color:#d4a72c}
  .bbr-chip.cta{background:#d4a72c;border-color:#d4a72c;font-weight:600}
  .bbr-chip.wa{background:#25d366;border-color:#25d366;color:#fff;font-weight:600}
  .bbr-chip.ghost{color:#667085}
  .bbr-form{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #e9e4d8;background:#fff}
  .bbr-form input{flex:1;min-width:0;border:1.5px solid #e9e4d8;border-radius:999px;padding:10px 14px;font:14px Inter,sans-serif;color:#1c2433}
  .bbr-form input:focus{outline:none;border-color:#d4a72c}
  .bbr-form button{border:0;background:#0f2547;color:#fff;border-radius:50%;width:40px;height:40px;cursor:pointer;display:grid;place-items:center;flex:none}
  .bbr-form button svg{width:18px;height:18px}
  .bbr-disc{font-size:11px;color:#8a94a6;text-align:center;padding:0 12px 8px;background:#fff}
  @media(max-width:760px){
    .bbr-chat-btn{right:14px;bottom:78px;width:52px;height:52px}
    .bbr-chat-tip{right:76px;bottom:86px}
    .bbr-chat{right:0;left:0;bottom:0;width:100%;max-width:100%;height:88dvh;border-radius:20px 20px 0 0}
  }
  @media(prefers-reduced-motion:reduce){.bbr-typing i{animation:none}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* ======================= HELPERS ======================= */
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const waLink = msg => (typeof wa === "function") ? wa(msg) : "https://wa.me/601131754033?text=" + encodeURIComponent(msg);
  const semDate = () => { const n = document.getElementById("semDates"); return n ? n.textContent.trim() : "November 2026"; };
  const reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  let lang = (() => {
    const l = (navigator.language || "en").toLowerCase();
    return l.startsWith("zh") ? "zh" : (l.startsWith("ms") || l.startsWith("id")) ? "ms" : "en";
  })();
  const t = () => T[lang];

  /* ======================= UI ======================= */
  const btn = el("button", "bbr-chat-btn"); btn.type = "button"; btn.setAttribute("aria-label", "Open chat");
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v3"/><circle cx="12" cy="2" r="0.6" fill="currentColor"/><rect x="4" y="6" width="16" height="12" rx="4"/><circle cx="9" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.4" fill="currentColor" stroke="none"/><path d="M9.5 15.2h5"/><path d="M2 11v3M22 11v3"/><path d="M9 18v2.5M15 18v2.5"/></svg><span class="dot"></span>';
  const tip = el("div", "bbr-chat-tip"); tip.hidden = true;
  const box = el("div", "bbr-chat"); box.hidden = true; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Chat with BelajarBeliRumah");
  box.innerHTML =
    '<div class="bbr-head"><img src="favicon.svg" alt=""><div class="t"><b></b><small></small></div>' +
    '<div class="bbr-langs"><button type="button" data-l="en">EN</button><button type="button" data-l="ms">BM</button><button type="button" data-l="zh">中文</button></div>' +
    '<button type="button" class="bbr-x" aria-label="Close chat">×</button></div>' +
    '<div class="bbr-log" aria-live="polite"></div>' +
    '<form class="bbr-form"><input type="text" autocomplete="off" maxlength="300"><button type="submit" aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></svg></button></form>' +
    '<div class="bbr-disc"></div>';
  document.body.append(btn, tip, box);
  const log = box.querySelector(".bbr-log"), form = box.querySelector(".bbr-form"), input = form.querySelector("input");

  function paintChrome() {
    box.querySelector(".bbr-head b").textContent = t().title;
    box.querySelector(".bbr-head small").textContent = t().status;
    box.querySelectorAll(".bbr-langs button").forEach(b => b.classList.toggle("on", b.dataset.l === lang));
    input.placeholder = t().placeholder;
    box.querySelector(".bbr-disc").textContent = t().disclaimer;
    tip.textContent = t().hello.split("\n")[0];
  }

  const scroll = () => { log.scrollTop = log.scrollHeight; };
  function say(text, who) {
    const m = el("div", "bbr-msg " + (who || "bot"));
    m.innerHTML = fmt(text);
    log.appendChild(m); scroll(); return m;
  }
  function chips(list) {
    const row = el("div", "bbr-chips");
    list.forEach(c => {
      const b = el("button", "bbr-chip" + (c.cls ? " " + c.cls : ""), c.label); b.type = "button";
      b.addEventListener("click", () => { if (c.echo !== false) say(c.label, "me"); c.go(); });
      row.appendChild(b);
    });
    log.appendChild(row); scroll();
  }
  // bot "types" for a moment before answering, feels more natural
  function reply(fn) {
    if (reduced) { fn(); return; }
    const ty = el("div", "bbr-typing"); ty.innerHTML = "<i></i><i></i><i></i>"; log.appendChild(ty); scroll();
    setTimeout(() => { ty.remove(); fn(); }, 550);
  }

  /* Page actions */
  function closeChat() { box.hidden = true; btn.hidden = false; }
  function openBooking() { closeChat(); const b = document.querySelector("[data-form]"); if (b) b.click(); }
  function openSeminar() { closeChat(); const b = document.querySelector("[data-seminar]"); if (b) b.click(); }
  function clickPay(key) { closeChat(); const b = document.querySelector('[data-plan="' + key + '"]'); if (b) b.click(); else openBooking(); }
  function goPrograms() { closeChat(); const s = document.getElementById("packages"); if (s) s.scrollIntoView({ behavior: "smooth" }); }
  function openWA(msg) { window.open(waLink(msg), "_blank", "noopener"); }

  const C = {
    book: () => ({ label: t().b.book, cls: "cta", echo: false, go: openBooking }),
    menu: () => ({ label: t().b.menu, cls: "ghost", echo: false, go: () => reply(menu) }),
    wa: msg => ({ label: t().b.wa, cls: "wa", echo: false, go: () => openWA(msg) })
  };

  /* ======================= TOPICS ======================= */
  let lastTopic = null;
  let lastText = "";             // the visitor's last typed question (used to pick the right Learn section)          // remembers what the chat is about, for follow-ups like "how much?"
  const PROGRAMS = ["ownStay", "investment", "sublet", "loan"];
  const TOPIC = {
    legit: () => {
      say(t().x.legit);
      chips([C.book(),
        { label: t().b.stories, cls: "cta", echo: false, go: () => { closeChat(); const s = document.getElementById("stories"); if (s) s.scrollIntoView({ behavior: "smooth" }); } },
        { label: "TikTok", echo: false, go: () => window.open("https://www.tiktok.com/@mokchin.belajarbelirumah", "_blank", "noopener") },
        { label: "Instagram", echo: false, go: () => window.open("https://www.instagram.com/mokchin.belajarbelirumah/", "_blank", "noopener") },
        { label: t().b.map, echo: false, go: () => window.open("https://www.google.com/maps/search/?api=1&query=Kelana%20Square%20Block%20B%2C%20Kelana%20Jaya%2C%20Petaling%20Jaya", "_blank", "noopener") },
        C.menu()]);
    },
    learn: () => {
      const s = lastText.toLowerCase();
      const anchor = /ccris|ctos|credit|reject|tolak/.test(s) ? "ccris"
        : /stamp|setem|down ?payment|deposit|upfront|legal|lawyer|guaman|peguam|cash|tunai|首付|印花|律师/.test(s) ? "cash"
        : /process|proses|step|langkah|how to buy|cara beli|流程|步骤/.test(s) ? "steps"
        : /spa|mot|margin|glossary|istilah|word/.test(s) ? "words"
        : /dsr|debt|hutang/.test(s) ? "dsr" : "";
      say(anchor === "dsr" ? t().x.learnDsr : t().x.learn);
      chips([C.book(), { label: t().b.seminar, echo: false, go: openSeminar }, C.menu()]);
    },
    eligibility: () => { say(t().x.eligibility); chips([C.book(), { label: t().b.plan, echo: false, go: () => clickPay("profileCheck") }, C.menu()]); },
    online: () => { say(t().x.online); chips([C.book(), C.menu()]); },
    guarantee: () => { say(t().x.guarantee); chips([C.book(), C.menu()]); },
    join: () => { say(t().x.join); chips([C.book(), { label: t().b.seminar, cls: "cta", echo: false, go: openSeminar }, C.menu()]); },
    thanks: () => { say(t().x.thanks); chips([C.book(), C.menu()]); },
    ok: () => { say(t().x.ok); chips([C.book(), C.menu()]); },
    bye: () => { say(t().x.bye); },
    bot: () => { say(t().x.bot); chips([C.wa("Hi BelajarBeliRumah, I'd like to talk to someone."), C.menu()]); },
    more: () => { (lastTopic && TOPIC[lastTopic] && lastTopic !== "more") ? TOPIC[lastTopic]() : menu(); },
    ownStay: () => { say(t().a.ownStay); chips([C.book(), { label: t().b.ownStay, echo: false, go: () => clickPay("ownStay") }, C.menu()]); },
    investment: () => { say(t().a.investment); chips([C.book(), { label: t().b.investment, echo: false, go: () => clickPay("investment") }, C.menu()]); },
    sublet: () => { say(t().a.sublet); chips([C.book(), { label: t().b.sublet, echo: false, go: () => clickPay("sublet") }, C.menu()]); },
    loan: () => { say(t().a.loan); chips([{ label: t().b.plan, cls: "cta", echo: false, go: () => clickPay("profileCheck") }, C.book(), C.menu()]); },
    consult: () => { say(t().a.consult); chips([C.book(), C.menu()]); },
    seminar: () => { say(t().a.seminar.replace("{date}", semDate())); chips([{ label: t().b.seminar, cls: "cta", echo: false, go: openSeminar }, C.menu()]); },
    prices: () => { say(t().a.prices); chips([C.book(), { label: t().b.programs, echo: false, go: goPrograms }, C.menu()]); },
    faq: () => {
      say(t().a.faqTitle);
      chips(Object.keys(t().faq).map(k => ({ label: t().faq[k][0], go: () => reply(() => FAQ(k)) })).concat([C.menu()]));
    },
    human: () => { say(t().a.human); chips([C.wa("Hi BelajarBeliRumah, I have a question."), C.menu()]); },
    pay: () => FAQ("pay"), sessions: () => FAQ("sessions"), location: () => FAQ("location"),
    dwy: () => FAQ("dwy"), which: () => FAQ("which")
  };
  function FAQ(k) {
    if (k === "location") {
      say(t().a.location);
      chips([{ label: t().b.map, echo: false, go: () => window.open("https://www.google.com/maps/search/?api=1&query=Kelana%20Square%20Block%20B%2C%20Kelana%20Jaya%2C%20Petaling%20Jaya", "_blank", "noopener") }, C.book(), C.menu()]);
      return;
    }
    say(t().faq[k][1]);
    chips([C.book(), C.menu()]);
  }
  function menu() {
    say(t().menuTitle);
    const m = t().m;
    chips(["ownStay", "investment", "sublet", "loan", "consult", "seminar", "prices", "faq", "human"]
      .map(k => ({ label: m[k], go: () => { lastTopic = k; lastText = ""; reply(TOPIC[k]); } })));
  }

  /* Typed questions */
  function detectLang(text) {
    if (CJK.test(text)) return "zh";
    const weak = (text.match(MALAY_WEAK) || []).length;
    if (MALAY_STRONG.test(text) || weak >= 2) return "ms";
    if (/[a-z]{3,}/i.test(text) && !(lang === "ms" && weak >= 1)) return "en";
    return lang;
  }
  // small typo tolerance: "invesment", "seminer", "consultaion"
  function near(a, b) {
    if (Math.abs(a.length - b.length) > 2) return false;
    const max = b.length >= 8 ? 2 : 1;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length] <= max;
  }
  function scores(text) {
    const s = " " + text.toLowerCase().replace(/[?!.,;:()"'“”‘’]/g, " ").replace(/\s+/g, " ") + " ";
    const words = s.trim().split(" ");
    const out = {};
    Object.keys(INTENTS).forEach(k => {
      let n = 0;
      INTENTS[k].forEach(w => {
        const latinWord = /^[a-z0-9:-]+$/.test(w);
        if (latinWord && w.length <= 3) { if (new RegExp("(^|[^a-z0-9])" + w.replace(/[-:]/g, "\\$&") + "([^a-z0-9]|$)").test(s)) n += w.length; }      // short words: whole word only (ok, tq, ftb…)
        else if (s.includes(w)) n += w.length;
        else if (latinWord && w.length >= 5 && words.some(x => x.length >= 4 && near(x, w))) n += w.length - 1;
      });
      if (n) out[k] = n;
    });
    return out;
  }
  const SMALL = ["thanks", "bye", "ok", "bot", "more"];
  const DEF_Q = /(what is|what's|whats|meaning of|apa itu|apa tu|maksud|什么是|是什么|什麼是|是什麼)/i;
  function pick(text) {
    const sc = scores(text);
    if (sc.learn && DEF_Q.test(text)) sc.learn += 10;   // "what is CCRIS?" is a learning question, not a rejected-loan one
    let ranked = Object.keys(sc).sort((a, b) => sc[b] - sc[a]);
    // small talk only wins when nothing else was asked ("ok thanks" vs "ok how much")
    const real = ranked.filter(k => SMALL.indexOf(k) < 0);
    if (real.length) ranked = real.concat(ranked.filter(k => SMALL.indexOf(k) > -1));
    let first = ranked[0] || null, second = ranked.find(k => k !== first && SMALL.indexOf(k) < 0 && T.en.m[k]) || null;
    // follow-ups: "how much?" right after a program → that program's price
    if ((first === "prices" || first === "pay" || first === "join") && PROGRAMS.indexOf(lastTopic) > -1 && !ranked.some(k => PROGRAMS.indexOf(k) > -1)) {
      return { first: "priceOf", second: null };
    }
    return { first: first, second: second };
  }
  TOPIC.priceOf = () => {
    say(t().x.priceOf[lastTopic]);
    const join = { ownStay: "ownStay", investment: "investment", sublet: "sublet", loan: "profileCheck" }[lastTopic];
    chips([C.book(), { label: lastTopic === "loan" ? t().b.plan : t().b[lastTopic], echo: false, go: () => clickPay(join) }, C.menu()]);
  };

  // Typed questions are saved (anonymously) to the "Chat questions" tab, so you can see what people ask
  function logQuestion(text, topic) {
    try {
      const api = (typeof BOOKING_API === "string") ? BOOKING_API.trim() : "";
      if (!api) return;
      const clean = text.replace(/\S+@\S+/g, "[email]").replace(/(\+?\d[\d\s-]{6,}\d)/g, "[number]").slice(0, 300);
      fetch(api, { method: "POST", mode: "no-cors", keepalive: true,
        body: JSON.stringify({ type: "chat", q: clean, topic: topic || "none", lang: lang, src: (typeof src === "string" ? src : "") }) }).catch(() => {});
    } catch (e) {}
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    const text = input.value.trim(); if (!text) return;
    lastText = text;
    input.value = "";
    say(text, "me");
    const l = detectLang(text);
    if (l !== lang) { lang = l; paintChrome(); }
    const { first, second } = pick(text);
    logQuestion(text, first);
    if (!first && (/^(hi+|hello|hey|helo|hai|hye|salam|assalamualaikum)\b/i.test(text) || /^(你好|您好|嗨|哈喽|哈囉|早安|午安)/.test(text))) { reply(() => { say(t().hello); menu(); }); return; }
    reply(() => {
      if (first && TOPIC[first]) {
        if (first !== "priceOf" && SMALL.indexOf(first) < 0) lastTopic = first;
        TOPIC[first]();
        if (second && second !== first) chips([{ label: t().x.also + t().m[second].replace(/^\S+\s/, ""), cls: "ghost", go: () => { lastTopic = second; reply(TOPIC[second]); } }]);
      } else {
        say(t().a.fallback);
        chips([C.wa("Hi BelajarBeliRumah, I have a question: " + text.slice(0, 200)), C.book(), C.menu()]);
      }
    });
  });

  /* Language switch */
  box.querySelectorAll(".bbr-langs button").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.l === lang) return;
    lang = b.dataset.l; paintChrome(); reply(menu);
  }));

  /* Open / close */
  let started = false;
  function openChat() {
    tip.hidden = true; box.hidden = false; btn.hidden = true;
    if (!started) { started = true; say(t().hello); menu(); }
    if (window.matchMedia("(min-width: 761px)").matches) input.focus({ preventScroll: true });
  }
  btn.addEventListener("click", openChat);
  tip.addEventListener("click", openChat);
  box.querySelector(".bbr-x").addEventListener("click", closeChat);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !box.hidden) closeChat(); });

  paintChrome();
  // a small "Hi!" bubble after a few seconds, once per visit
  let tipShown = false;
  try { tipShown = sessionStorage.getItem("bbrTip") === "1"; } catch (e) {}
  if (!tipShown) setTimeout(() => {
    if (!started && box.hidden) { tip.hidden = false; try { sessionStorage.setItem("bbrTip", "1"); } catch (e) {} setTimeout(() => { tip.hidden = true; }, 9000); }
  }, 6000);
})();
