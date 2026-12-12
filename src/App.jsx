import React, { useEffect, useMemo, useRef, useState } from "react";
import {
    Activity,
    Bot,
    Check,
    ChevronRight,
    Copy,
    ExternalLink,
    FileText,
    Layers,
    MessageSquare,
    Music,
    Scissors,
    Search,
    Send,
    Sparkles,
    Terminal,
    Trophy,
    Zap,
} from "lucide-react";

const COMMUNITY_SALURAN_URL =
"https://whatsapp.com/channel/0029VbEF9fG0VycQ1Vxs1j1B";

const COMMUNITY_GROUP_URL =
"https://chat.whatsapp.com/KodeUndanganKomunitas";

const COBA_BOT_URL =
"https://wa.me/6281234567890";

const COMMANDS_DATA = [
    { id: "menu", trigger: ".menu", aliases: [], args: "", description: "Menampilkan daftar perintah", category: "Utama & AI", example: ".menu" },
    { id: "ai", trigger: ".ai", aliases: [], args: "<pertanyaan>", description: "Tanya AI (teks, gambar, video, PDF, atau reply VN)", category: "Utama & AI", example: ".ai jelaskan cara kerja jaringan komputer" },
    { id: "roast", trigger: ".roast", aliases: [], args: "", description: "Roasting foto, stiker, atau chat yang di-reply", category: "Utama & AI", example: ".roast" },
    { id: "ringkas", trigger: ".ringkas", aliases: [".rangkum"], args: "", description: "Merangkum 50 pesan terakhir di chat", category: "Utama & AI", example: ".ringkas" },
    { id: "stiker", trigger: ".stiker", aliases: [".s"], args: "", description: "Ubah gambar atau video menjadi stiker", category: "Utama & AI", example: ".s" },
    { id: "sa", trigger: ".sa", aliases: [".stikeraudio"], args: "", description: "Buat stiker bersuara (gambar + audio/VN atau video)", category: "Utama & AI", example: ".sa" },
    { id: "qr", trigger: ".qr", aliases: [], args: "<teks/link>", description: "Buat gambar QR Code", category: "Utama & AI", example: ".qr https://example.com" },
    { id: "scanqr", trigger: ".scanqr", aliases: [".readqr"], args: "", description: "Baca isi QR Code dari gambar/stiker", category: "Utama & AI", example: ".scanqr" },
    { id: "bkp", trigger: ".bkp", aliases: [], args: "", description: "Kirim video pendek yang tersedia di bot", category: "Utama & AI", example: ".bkp" },
    { id: "mp4", trigger: ".mp4", aliases: [".tomp4"], args: "", description: "Ubah stiker video (dengan/tanpa suara) menjadi MP4", category: "Utama & AI", example: ".mp4" },
    { id: "addbot", trigger: ".addbot", aliases: [".join"], args: "<link grup>", description: "Masukkan bot ke grup (minimal 10 anggota)", category: "Utama & AI", example: ".addbot https://chat.whatsapp.com/KodeUndangan" },
    { id: "gif", trigger: ".gif", aliases: [], args: "", description: "Ubah video menjadi GIF tanpa suara", category: "Lagu/audio & video", example: ".gif" },
    { id: "dl", trigger: ".dl", aliases: [], args: "<link>", description: "Download video TikTok, IG Reels, atau YouTube Shorts", category: "Lagu/audio & video", example: ".dl https://example.com/video" },
    { id: "spotify", trigger: ".spotify", aliases: [".sp"], args: "<link>", description: "Download lagu MP3 dari link Spotify", category: "Lagu/audio & video", example: ".sp <link Spotify>" },
    { id: "mp3", trigger: ".mp3", aliases: [], args: "", description: "Ekstrak audio MP3 dari video yang di-reply", category: "Lagu/audio & video", example: ".mp3" },
    { id: "play", trigger: ".play", aliases: [".ytmp3"], args: "<judul/link>", description: "Cari & download lagu MP3 dari YouTube", category: "Lagu/audio & video", example: ".play Night Changes" },
    { id: "nobg", trigger: ".nobg", aliases: [".removebg"], args: "", description: "Hapus background foto menjadi PNG transparan", category: "Nobg & JPG", example: ".nobg" },
    { id: "snobg", trigger: ".snobg", aliases: [".stikernobg"], args: "", description: "Hapus background foto langsung menjadi stiker", category: "Nobg & JPG", example: ".snobg" },
    { id: "jpg", trigger: ".jpg", aliases: [".toimg"], args: "", description: "Ubah stiker yang di-reply menjadi gambar JPG", category: "Nobg & JPG", example: ".jpg" },
    { id: "level", trigger: ".level", aliases: [".rank"], args: "", description: "Cek level, XP, dan peringkat chat kamu", category: "Level & XP", example: ".level" },
    { id: "leaderboard", trigger: ".leaderboard", aliases: [".lb"], args: "", description: "Lihat Top 10 member paling aktif di chat ini", category: "Level & XP", example: ".lb" },
    { id: "streak", trigger: ".streak", aliases: [], args: "", description: "Cek daily streak aktif & rekor streak harianmu", category: "Level & XP", example: ".streak" },
    { id: "topstreak", trigger: ".topstreak", aliases: [".streaklb"], args: "", description: "Lihat Top 10 streak terpanjang di chat ini", category: "Level & XP", example: ".topstreak" },
    { id: "tebakbendera", trigger: ".tebakbendera", aliases: [".tb"], args: "", description: "Kuis tebak bendera negara berhadiah XP", category: "Level & XP", example: ".tb" },
    { id: "tebakibukota", trigger: ".tebakibukota", aliases: [".tk"], args: "", description: "Kuis tebak nama ibu kota berhadiah XP", category: "Level & XP", example: ".tk" },
    { id: "tebakilmuwan", trigger: ".tebakilmuwan", aliases: [".tn"], args: "", description: "Kuis tebak nama ilmuwan berhadiah XP", category: "Level & XP", example: ".tn" },
    { id: "kuis", trigger: ".kuis", aliases: [], args: "", description: "Kuis Sigma berhadiah XP untuk menaikkan level", category: "Level & XP", example: ".kuis" },
    { id: "topdf", trigger: ".topdf", aliases: [".conv pdf"], args: "", description: "Ubah dokumen ke PDF", category: "Konversi", example: ".topdf" },
    { id: "toword", trigger: ".toword", aliases: [".conv docx"], args: "", description: "Ubah PDF/ZIP ke Word (.docx)", category: "Konversi", example: ".toword" },
    { id: "toexcel", trigger: ".toexcel", aliases: [".conv xlsx"], args: "", description: "Ubah PDF/ZIP ke Excel (.xlsx)", category: "Konversi", example: ".toexcel" },
    { id: "zippdf", trigger: ".zippdf", aliases: [".conv zip"], args: "", description: "Kompres PDF ke ZIP atau ekstrak ZIP ke PDF", category: "Konversi", example: ".zippdf" },
];

const CATEGORIES = [
    { name: "Semua", icon: Layers },
    { name: "Utama & AI", icon: Sparkles },
    { name: "Lagu/audio & video", icon: Music },
    { name: "Nobg & JPG", icon: Scissors },
    { name: "Level & XP", icon: Trophy },
    { name: "Konversi", icon: FileText },
];

function formatUptime(totalSeconds) {
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    if (days) return `${days}h ${hours}j ${minutes}m`;
    if (hours) return `${hours}j ${minutes}m`;
    return `${minutes}m`;
}

function makeDemoReply(input, uptime, totalCommands) {
    const command = input.trim();
    const lower = command.toLowerCase();

    if (lower === ".addbot" || lower.startsWith(".addbot ") || lower === ".join" || lower.startsWith(".join ")) {
        const link = command.replace(/^\.(?:addbot|join)\s*/i, "").trim();
        if (!link) {
            return `┌─[ TAMBAH BOT KE GRUP ]\n│ Syarat : Minimal 10 anggota\n│ Format : .addbot <link grup>\n└─────────\n\nSertakan link undangan grup WhatsApp (https://chat.whatsapp.com/...) atau masukkan nomor bot langsung ke grup.`;
        }
        return `┌─[ SIGMA BOT — UNDANGAN GRUP ]\n│ Link : ${link}\n│ Syarat : Minimal 10 anggota\n└─────────\n\nBot akan mengecek jumlah anggota grup terlebih dahulu. Jika anggota sudah mencapai minimal 10 orang, SIGMA BOT otomatis bergabung!`;
    }

    if (lower === ".menu") {
        return `┌─[ SIGMA BOT ]\n│ Mode : Simulasi website\n│ Aktif : ${uptime}\n│ Total perintah dicoba : ${totalCommands}\n└─────────\n\nKetik perintah yang tersedia untuk melihat contoh format balasan SIGMA BOT.\n\nCatatan: simulasi ini bukan koneksi langsung ke WhatsApp.`;
    }

    if (lower.startsWith(".ai")) {
        const question = command.slice(3).trim() || "Halo SIGMA BOT";
        return `┌─[ SIGMA AI — CONTOH ]\n│ Pertanyaan : ${question}\n│ Mode : Pratinjau simulasi\n└─────────\n\nIni contoh tampilan balasan AI. Untuk mendapatkan jawaban AI sungguhan, hubungkan endpoint /api/chat dengan backend SIGMA BOT.`;
    }

    if (lower === ".ringkas" || lower === ".rangkum") {
        return `┌─[ RINGKASAN CHAT — CONTOH ]\n│ Cakupan : 50 pesan terakhir\n│ Mode : Pratinjau simulasi\n└─────────\n\nBot akan merangkum poin-poin penting dari 50 pesan terakhir di grup/chat WhatsApp kamu.`;
    }

    if (lower === ".lb" || lower === ".leaderboard") {
        return `┌─[ LEADERBOARD ANGGOTA ]\n│ Sumber : Data WhatsApp\n│ Status : Tidak terhubung di demo\n└─────────\n\nPeringkat anggota asli belum dapat ditampilkan dari simulasi website. Hubungkan backend agar data anggota dan XP tampil secara nyata.`;
    }

    if (lower === ".level" || lower === ".rank") {
        return `┌─[ LEVEL ANGGOTA ]\n│ Sumber : Data WhatsApp\n│ Status : Tidak terhubung di demo\n└─────────\n\nLevel dan XP akun asli hanya bisa dibaca oleh bot melalui WhatsApp setelah backend terhubung.`;
    }

    if (lower === ".streak" || lower === ".topstreak" || lower === ".streaklb") {
        return `┌─[ 🔥 SIGMA DAILY STREAK ]\n│ Streak Aktif : 7 Hari 🔥🔥🔥\n│ Rekor Terbaik : 14 Hari 🏆\n│ Status : ✅ Aktif hari ini\n└─────────\n\nIni contoh tampilan Daily Streak ala Duolingo. Di WhatsApp asli, streak bertambah otomatis setiap hari saat kamu aktif chat (+Bonus XP harian)!`;
    }

    if (
        [".tebakbendera", ".tb", ".tebakibukota", ".tk", ".tebakilmuwan", ".tn", ".kuis"].includes(lower)
    ) {
        return `┌─[ 🎮 MINI KUIS SIGMA — CONTOH ]\n│ Hadiah : +50 XP\n│ Waktu : 30 detik\n└─────────\n\nContoh soal kuis berhadiah XP! Mainkan langsung di WhatsApp untuk mengumpulkan XP dan naik level.`;
    }

    if (lower === ".ping") {
        return `┌─[ DEMO STATUS ]\n│ Mode : Simulasi lokal\n│ Uptime demo : ${uptime}\n└─────────\n\nIni bukan ping server bot yang sebenarnya.`;
    }

    const known = COMMANDS_DATA.some(
        (item) =>
        lower === item.trigger ||
        item.aliases.some((alias) => lower === alias) ||
        lower.startsWith(`${item.trigger} `) ||
        item.aliases.some((alias) => lower.startsWith(`${alias} `))
    );

    if (known) {
        return `┌─[ SIGMA BOT ]\n│ Perintah : ${command}\n│ Mode : Pratinjau\n└─────────\n\nPerintah dikenali oleh daftar website. Eksekusi fitur aslinya tetap dilakukan melalui bot WhatsApp, bukan dari simulator ini.`;
    }

    return `┌─[ SIGMA BOT ]\n│ Perintah : ${command}\n└─────────\n\nPerintah belum ada di daftar simulasi. Ketik .menu untuk melihat perintah yang tersedia.`;
}

async function getDemoReply(command, uptime, totalCommands) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ command, user: "Web Demo" }),
            signal: controller.signal,
        });

        if (response.ok) {
            const data = await response.json();
            if (typeof data?.reply === "string" && data.reply.trim()) {
                return data.reply;
            }
        }
    } catch {
        // Gunakan jawaban simulasi jika endpoint backend belum tersedia.
    } finally {
        clearTimeout(timeout);
    }

    return makeDemoReply(command, uptime, totalCommands);
}

function renderWhatsAppText(value) {
    const lines = value.split("\n");
    return lines.map((line, lineIndex) => {
        const parts = line.split(/(\*[^*]+\*|_[^_]+_|`[^`]+`)/g);
        return (
            <React.Fragment key={lineIndex}>
                {parts.map((part, partIndex) => {
                    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
                        return <strong key={partIndex}>{part.slice(1, -1)}</strong>;
                    }
                    if (part.startsWith("_") && part.endsWith("_") && part.length > 2) {
                        return <em key={partIndex}>{part.slice(1, -1)}</em>;
                    }
                    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
                        return <code key={partIndex} className="rounded bg-white/10 px-1 py-0.5">{part.slice(1, -1)}</code>;
                    }
                    return <React.Fragment key={partIndex}>{part}</React.Fragment>;
                })}
                {lineIndex < lines.length - 1 ? "\n" : null}
            </React.Fragment>
        );
    });
}

export default function App() {
    const [uptimeSeconds, setUptimeSeconds] = useState(0);
    const [totalCommands, setTotalCommands] = useState(0);
    const [totalPerintah, setTotalPerintah] = useState(1376);
    const [totalUser, setTotalUser] = useState(8);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("Semua");
    const [copiedId, setCopiedId] = useState(null);
    const [toastText, setToastText] = useState("");
    const [chatInput, setChatInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [inviteLink, setInviteLink] = useState("");
    const [inviteStatus, setInviteStatus] = useState({ loading: false, ok: null, msg: "" });
    const [chatMessages, setChatMessages] = useState([
        {
            id: 1,
            sender: "bot",
            time: "Demo",
            text: "┌─[ SIGMA BOT ]\n│Selamat datang!\n│Model : Gemini, OpenRouter, Groq\n│Mode : Simulasi website\n└─────────\n\nKetik .menu atau pilih perintah cepat untuk melihat contoh balasan. Ini bukan chat WhatsApp langsung.",
        },
    ]);

    async function handleAddBotWeb(e) {
        e.preventDefault();
        const link = inviteLink.trim();
        if (!link || inviteStatus.loading) return;

        setInviteStatus({ loading: true, ok: null, msg: "" });
        try {
            const res = await fetch("/api/addbot", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ link }),
            });
            const data = await res.json();
            if (res.ok && data.ok) {
                setInviteStatus({ loading: false, ok: true, msg: data.message });
                setInviteLink("");
            } else {
                setInviteStatus({ loading: false, ok: false, msg: data.error || "Gagal menambahkan bot ke grup." });
            }
        } catch {
            setInviteStatus({ loading: false, ok: false, msg: "Server bot sedang tidak dapat dihubungi." });
        }
    }

    const chatEndRef = useRef(null);

    useEffect(() => {
        let active = true;
        const syncStats = async () => {
            try {
                const res = await fetch('/api/stats');
                if (!res.ok) return;
                const data = await res.json();
                if (!active) return;
                if (typeof data.uptimeSeconds === 'number') setUptimeSeconds(data.uptimeSeconds);
                if (typeof data.totalPerintah === 'number') setTotalPerintah(data.totalPerintah);
                if (typeof data.totalUser === 'number') setTotalUser(data.totalUser);
            } catch {}
        };
        syncStats();
        const uptimeTimer = setInterval(() => setUptimeSeconds((value) => value + 1), 1000);
        const statsTimer = setInterval(syncStats, 10000);
        return () => {
            active = false;
            clearInterval(uptimeTimer);
            clearInterval(statsTimer);
        };
    }, []);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [chatMessages, isTyping]);

    useEffect(() => {
        if (!toastText) return undefined;
        const timer = setTimeout(() => {
            setToastText("");
            setCopiedId(null);
        }, 2200);
        return () => clearTimeout(timer);
    }, [toastText]);

    const uptimeFormatted = useMemo(() => formatUptime(uptimeSeconds), [uptimeSeconds]);

    const filteredCommands = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        return COMMANDS_DATA.filter((item) => {
            const matchesCategory = activeCategory === "Semua" || item.category === activeCategory;
            if (!matchesCategory) return false;
            if (!query) return true;
            return (
                item.trigger.toLowerCase().includes(query) ||
                item.aliases.some((alias) => alias.toLowerCase().includes(query)) ||
                item.description.toLowerCase().includes(query) ||
                item.category.toLowerCase().includes(query) ||
                item.args.toLowerCase().includes(query)
            );
        });
    }, [searchQuery, activeCategory]);

    const groupedCommands = useMemo(
        () =>
        filteredCommands.reduce((groups, item) => {
            if (!groups[item.category]) groups[item.category] = [];
            groups[item.category].push(item);
            return groups;
        }, {}),
        [filteredCommands]
    );

    const presetChips = [".menu", ".ai jelaskan quantum", ".ringkas", ".kuis", ".tb", ".streak", ".lb", ".nobg"];

    async function handleCopyCommand(command) {
        const value = command.args ? `${command.trigger} ${command.args}` : command.trigger;
        try {
            await navigator.clipboard.writeText(value);
            setCopiedId(command.id);
            setToastText(`Perintah "${value}" berhasil disalin`);
        } catch {
            setToastText("Clipboard tidak tersedia di browser ini");
        }
    }

    async function handleSendDemo(preset) {
        const raw = typeof preset === "string" ? preset : chatInput;
        const message = raw.trim();
        if (!message || isTyping) return;

        const now = new Date();
        const time = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
        const nextCount = totalCommands + 1;

        setTotalCommands(nextCount);
        setChatMessages((previous) => [
            ...previous,
            { id: Date.now(), sender: "user", time, text: message },
        ]);
        if (typeof preset !== "string") setChatInput("");
        setIsTyping(true);

        const reply = await getDemoReply(message, uptimeFormatted, nextCount);
        const replyTime = new Date().toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
        });

        setChatMessages((previous) => [
            ...previous,
            { id: Date.now() + 1, sender: "bot", time: replyTime, text: reply },
        ]);
        setIsTyping(false);
    }

    return (
        <div className="min-h-screen overflow-x-hidden bg-black font-sans text-white antialiased selection:bg-white selection:text-black">
            <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
                <div className="absolute -top-40 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-white/[0.03] blur-[140px]" />
                <div className="absolute -right-32 top-[38%] h-[480px] w-[480px] rounded-full bg-white/[0.02] blur-[150px]" />
                <div className="absolute -bottom-20 -left-32 h-[460px] w-[460px] rounded-full bg-white/[0.02] blur-[140px]" />
            </div>

            {toastText && (
                <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-[#333] bg-[#0a0a0a]/95 px-4 py-3 text-sm font-medium shadow-2xl backdrop-blur-md">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-black"><Check className="h-3.5 w-3.5" /></span>
                    <span>{toastText}</span>
                </div>
            )}

            <header className="sticky top-0 z-40 border-b border-[#222] bg-black/85 backdrop-blur-xl">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
                    <a href="#beranda" className="group flex items-center gap-3">
                        <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#333] bg-[#0a0a0a]">
                            <Terminal className="h-4 w-4 transition-transform group-hover:scale-110" />
                            <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                            </span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-base font-bold tracking-wider">SIGMA BOT</span>
                            <span className="text-[11px] font-medium text-[#a3a3a3]">Bot WhatsApp</span>
                        </div>
                    </a>

                    <nav className="hidden items-center gap-7 text-sm font-medium text-[#a3a3a3] md:flex">
                        <a href="#beranda" className="transition-colors hover:text-white">Beranda</a>
                        <a href="#panduan" className="transition-colors hover:text-white">Cara Pakai</a>
                        <a href="#perintah" className="transition-colors hover:text-white">Daftar Perintah</a>
                        <a href="#demo" className="transition-colors hover:text-white">Demo</a>
                    </nav>

                    <a href={COMMUNITY_SALURAN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-black transition hover:bg-[#e5e5e5] sm:text-sm">
                        <span>Gabung Saluran WhatsApp</span><ExternalLink className="h-3.5 w-3.5" />
                    </a>
                </div>
            </header>

            <main className="relative z-10">
                <section id="beranda" className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:pb-24 lg:pt-20">
                    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                        <div className="space-y-6 lg:col-span-7">
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#292929] bg-[#0a0a0a] px-3 py-1.5 text-xs text-[#a3a3a3]">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                                </span>
                                BOT WHATSAPP
                            </div>
                            <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl">
                                Bot WhatsApp untuk <span className="underline decoration-[#444] decoration-2 underline-offset-8">Semua</span>
                            </h1>
                            <p className="max-w-2xl text-base leading-relaxed text-[#a3a3a3] sm:text-lg">
                                SIGMA BOT adalah bot WhatsApp hybrid <span className="font-medium text-white">Node.js + Python</span> dengan fitur AI, pengolahan media, stiker, konversi dokumen, serta sistem XP.
                            </p>
                            <div className="flex flex-wrap items-center gap-3.5 pt-2">
                                <a href="#perintah" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#e5e5e5]"><Zap className="h-4 w-4" /><span>Jelajahi Perintah</span></a>
                                <a href={COMMUNITY_SALURAN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-[#333] bg-[#0a0a0a] px-5 py-3 text-sm font-semibold transition hover:border-white"><span>Gabung Saluran WhatsApp</span><ChevronRight className="h-4 w-4" /></a>
                            </div>

                            <div className="grid grid-cols-3 gap-3 border-t border-[#222] pt-5">
                                <div><div className="text-xl font-bold sm:text-2xl">{COMMANDS_DATA.length}</div><div className="text-xs text-[#737373]">Daftar Perintah</div></div>
                                <div><div className="text-xl font-bold sm:text-2xl">Hybrid</div><div className="text-xs text-[#737373]">Node.js + Python</div></div>
                                <div><div className="text-xl font-bold sm:text-2xl">24/7</div><div className="text-xs text-[#737373]">Aktif</div></div>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="rounded-2xl border border-[#222] bg-[#0a0a0a] p-1 shadow-2xl">
                                <div className="flex items-center justify-between rounded-t-xl border-b border-[#222] bg-[#111] px-4 py-3">
                                    <div className="flex items-center gap-2"><Bot className="h-4 w-4" /><span className="text-sm font-semibold">SIGMA BOT</span></div>
                                    <span className="font-mono text-[11px] text-[#737373]">INFO BOT</span>
                                </div>
                                <div className="p-5 sm:p-6">
                                    <div className="rounded-xl border border-[#222] bg-black p-4 font-mono text-sm leading-relaxed text-[#a3a3a3]">
                                        <div>
                                            ┌─[ <span className="font-bold text-white">SIGMA BOT</span> ]
                                        </div>
                                        <div>│ Platform : WhatsApp</div>
                                        <div>│ Pengelola : <span className="text-white">Sigma</span></div>
                                        <div>│ Aktif : <span className="text-emerald-400">{uptimeFormatted}</span></div>
                                        <div>│ Total Perintah : <span className="text-white">{totalPerintah}</span></div>
                                        <div>│ User : <span className="text-white">{totalUser}</span></div>
                                        <div>└─────────</div>
                                    </div>
                                    <div className="mt-4 flex items-center justify-between gap-3 text-xs text-[#737373]">
                                        <span className="flex items-center gap-2">
                                            <span className="relative flex h-2 w-2">
                                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                                            </span>
                                            <Activity className="h-3.5 w-3.5" />
                                            Uptime &amp; counter sinkron otomatis
                                        </span>
                                        <button onClick={() => handleCopyCommand({ id: "hero-menu", trigger: ".menu", args: "" })} className="inline-flex items-center gap-1 rounded-lg border border-[#333] bg-[#111] px-2.5 py-1 font-mono text-[11px] text-white transition hover:border-white"><Copy className="h-3 w-3" />Salin .menu</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="panduan" className="mx-auto max-w-6xl border-t border-[#222] px-4 py-16 sm:px-6">
                    <div className="mx-auto mb-12 max-w-2xl text-center">
                        <div className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#737373]">
                            PANDUAN CEPAT
                        </div>
                        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                            Cara Menggunakan Bot
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-[#a3a3a3] sm:text-base">
                            Ikuti langkah ini untuk menambahkan <span className="font-semibold text-white">SIGMA BOT</span> ke grup WhatsApp Kamu
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                        <div className="group rounded-2xl border border-[#222] bg-[#0a0a0a] p-6 transition hover:border-white/40 hover:bg-[#111]">
                            <div className="mb-4 font-mono text-xs font-bold tracking-wider text-[#737373] transition-colors group-hover:text-white">
                                01.
                            </div>
                            <h3 className="mb-2.5 text-base font-bold text-white">
                                Langkah 1: Bergabung dengan Saluran
                            </h3>
                            <p className="text-sm leading-relaxed text-[#a3a3a3]">
                                Klik tombol{" "}
                                <a
                                    href={COMMUNITY_SALURAN_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-semibold text-white underline decoration-[#444] underline-offset-4 hover:decoration-white"
                                >
                                    &quot;Gabung Saluran WhatsApp&quot;
                                </a>{" "}
                                di atas untuk masuk ke saluran resmi SIGMA BOT dan mendapatkan info pembaruan.
                            </p>
                        </div>

                        <div className="group rounded-2xl border border-[#222] bg-[#0a0a0a] p-6 transition hover:border-white/40 hover:bg-[#111]">
                            <div className="mb-4 font-mono text-xs font-bold tracking-wider text-[#737373] transition-colors group-hover:text-white">
                                02.
                            </div>
                            <h3 className="mb-2.5 text-base font-bold text-white">
                                Langkah 2: Undang Bot ke Grup Kamu
                            </h3>
                            <p className="text-sm leading-relaxed text-[#a3a3a3]">
                                Gunakan perintah{" "}
                                <button
                                    type="button"
                                    onClick={() =>
                                        handleCopyCommand({
                                            id: "guide-addbot",
                                            trigger: ".addbot",
                                            args: "<link grup>",
                                        })
                                    }
                                    title="Klik untuk menyalin perintah"
                                    className="mx-0.5 inline-flex items-center rounded-md border border-[#333] bg-[#141414] px-2 py-0.5 font-mono text-xs font-semibold text-white transition hover:border-white"
                                >
                                    .addbot &lt;link grup&gt;
                                </button>{" "}
                                di chat bot (atau masukkan nomor bot langsung) untuk mengundang SIGMA BOT ke grup WhatsApp Kamu.
                            </p>
                        </div>

                        <div className="group rounded-2xl border border-[#222] bg-[#0a0a0a] p-6 transition hover:border-white/40 hover:bg-[#111]">
                            <div className="mb-4 font-mono text-xs font-bold tracking-wider text-[#737373] transition-colors group-hover:text-white">
                                03.
                            </div>
                            <h3 className="mb-2.5 text-base font-bold text-white">
                                Langkah 3: Perhatikan Batas Anggota
                            </h3>
                            <p className="text-sm leading-relaxed text-[#a3a3a3]">
                                Pastikan grup WhatsApp Kamu memiliki minimal{" "}
                                <span className="font-semibold text-white">10 anggota</span> agar bot dapat bergabung dan bekerja dengan optimal.
                            </p>
                        </div>
                    </div>
                </section>

                <section id="perintah" className="mx-auto max-w-6xl border-t border-[#222] px-4 py-14 sm:px-6">
                    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#737373]"><Terminal className="h-3.5 w-3.5 text-white" />Command Explorer</div>
                            <h2 className="text-2xl font-bold sm:text-3xl">Daftar Perintah SIGMA BOT</h2>
                            <p className="mt-1 text-sm text-[#a3a3a3]">Cari perintah dan salin formatnya untuk digunakan di WhatsApp.</p>
                        </div>
                        <div className="relative w-full sm:w-80">
                            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737373]" />
                            <input value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Cari perintah, alias, atau fungsi..." className="w-full rounded-xl border border-[#222] bg-[#0a0a0a] py-2.5 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-[#737373] focus:border-white" />
                        </div>
                    </div>

                    <div className="mb-7 flex items-center gap-2 overflow-x-auto pb-3">
                        {CATEGORIES.map((category) => {
                            const Icon = category.icon;
                            const active = activeCategory === category.name;
                            const count = category.name === "Semua" ? COMMANDS_DATA.length : COMMANDS_DATA.filter((item) => item.category === category.name).length;
                            return (
                                <button key={category.name} onClick={() => setActiveCategory(category.name)} className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition sm:text-sm ${active ? "border-white bg-white text-black" : "border-[#222] bg-[#0a0a0a] text-[#a3a3a3] hover:border-[#555] hover:text-white"}`}>
                                    <Icon className="h-3.5 w-3.5" /><span>{category.name}</span><span className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${active ? "bg-black text-white" : "bg-[#111] text-[#a3a3a3]"}`}>{count}</span>
                                </button>
                            );
                        })}
                    </div>

                    {filteredCommands.length === 0 ? (
                        <div className="rounded-2xl border border-[#222] bg-[#0a0a0a] p-12 text-center">
                            <p className="font-medium">Tidak ada perintah yang cocok dengan “{searchQuery}”.</p>
                            <button onClick={() => { setSearchQuery(""); setActiveCategory("Semua"); }} className="mt-3 text-xs font-semibold text-[#a3a3a3] underline hover:text-white">Reset pencarian</button>
                        </div>
                    ) : (
                        <div className="space-y-10">
                            {Object.entries(groupedCommands).map(([categoryName, items]) => (
                                <div key={categoryName} className="space-y-4">
                                    <div className="flex items-center justify-between border-b border-[#222] pb-2"><h3 className="text-sm font-bold uppercase tracking-wider">{categoryName}</h3><span className="text-xs text-[#737373]">{items.length} perintah</span></div>
                                    <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                                        {items.map((item) => {
                                            const copied = copiedId === item.id;
                                            return (
                                                <div key={item.id} className="group flex items-start justify-between gap-4 rounded-2xl border border-[#222] bg-[#0a0a0a] p-4 transition hover:border-white/40 hover:bg-[#111]">
                                                    <div className="min-w-0 space-y-1.5">
                                                        <div className="flex flex-wrap items-center gap-1.5 font-mono text-sm">
                                                            <span className="font-bold">{item.trigger}</span>
                                                            {item.aliases.map((alias) => <span key={alias} className="rounded-md border border-[#333] bg-[#111] px-1.5 py-0.5 text-xs text-[#a3a3a3]">{alias}</span>)}
                                                            {item.args && <span className="text-xs text-[#737373]">{item.args}</span>}
                                                        </div>
                                                        <p className="text-sm leading-snug text-[#a3a3a3]">{item.description}</p>
                                                    </div>
                                                    <button onClick={() => handleCopyCommand(item)} title={`Salin ${item.trigger}`} className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${copied ? "border-white bg-white text-black" : "border-[#333] bg-[#111] hover:border-white hover:bg-white hover:text-black"}`}>
                                                        {copied ? <><Check className="h-3.5 w-3.5" />Tersalin</> : <><Copy className="h-3.5 w-3.5" />Salin</>}
                                                    </button>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <section id="demo" className="mx-auto max-w-6xl border-t border-[#222] px-4 py-14 sm:px-6">
                    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                        <div className="space-y-5 lg:col-span-5">
                            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#737373]"><MessageSquare className="h-3.5 w-3.5 text-white" />Demo Chat</div>
                            <h2 className="text-2xl font-bold sm:text-3xl">Pratinjau Perintah SIGMA BOT</h2>
                            <p className="text-sm leading-relaxed text-[#a3a3a3]">Coba perintah seperti <code className="font-semibold text-white">.menu</code>, <code className="font-semibold text-white">.kuis</code>, atau <code className="font-semibold text-white">.ai</code>. Panel ini hanya simulasi tampilan, bukan percakapan WhatsApp langsung.</p>

                            <div className="space-y-2.5">
                                <div className="text-xs font-semibold uppercase tracking-wider text-[#737373]">Perintah cepat:</div>
                                <div className="flex flex-wrap gap-2">
                                    {presetChips.map((chip) => <button key={chip} onClick={() => handleSendDemo(chip)} disabled={isTyping} className="rounded-xl border border-[#333] bg-[#0a0a0a] px-3 py-1.5 font-mono text-xs transition hover:border-white hover:bg-white hover:text-black disabled:opacity-50">{chip}</button>)}
                                </div>
                            </div>

                            <div className="space-y-3 rounded-2xl border border-[#222] bg-[#0a0a0a] p-4 text-xs text-[#a3a3a3]">
                                <div className="font-semibold text-white">Tambahkan SIGMA BOT ke Grup</div>
                                <p className="text-[#737373]">
                                    Masukkan link undangan grup WhatsApp di bawah ini (syarat minimal <span className="font-semibold text-white">10 anggota</span>).
                                </p>
                                <form onSubmit={handleAddBotWeb} className="flex flex-col gap-2 sm:flex-row">
                                    <input
                                        value={inviteLink}
                                        onChange={(e) => setInviteLink(e.target.value)}
                                        placeholder="https://chat.whatsapp.com/..."
                                        className="min-w-0 flex-1 rounded-xl border border-[#222] bg-[#141414] px-3 py-2 text-xs text-white outline-none placeholder:text-[#666] focus:border-white"
                                    />
                                    <button
                                        type="submit"
                                        disabled={inviteStatus.loading || !inviteLink.trim()}
                                        className="shrink-0 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-[#e5e5e5] disabled:opacity-50"
                                    >
                                        {inviteStatus.loading ? "Memproses..." : "Tambah Bot"}
                                    </button>
                                </form>
                                {inviteStatus.msg && (
                                    <p className={`text-xs font-medium ${inviteStatus.ok ? "text-emerald-400" : "text-red-400"}`}>
                                        {inviteStatus.msg}
                                    </p>
                                )}
                                <a href={COBA_BOT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 pt-1 font-semibold text-white hover:underline">
                                    <span>Atau chat bot langsung di WhatsApp</span>
                                    <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                            </div>
                        </div>

                        <div className="lg:col-span-7">
                            <div className="overflow-hidden rounded-2xl border border-[#222] bg-[#050505] shadow-2xl">
                                <div className="flex items-center justify-between border-b border-[#222] bg-[#0f0f0f] px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white font-bold text-black"><Bot className="h-5 w-5" /></div>
                                        <div>
                                            <div className="flex items-center gap-2"><span className="text-sm font-bold">SIGMA BOT</span><span className="rounded border border-[#333] bg-[#1a1a1a] px-1.5 py-0.5 text-[10px] font-semibold">DEMO</span></div>
                                            <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                                                <span className="relative flex h-2 w-2">
                                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                                                </span>
                                                <span>{isTyping ? "mengetik..." : "online"}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="h-[370px] space-y-3 overflow-y-auto bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:18px_18px] p-4">
                                    {chatMessages.map((message) => (
                                        <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                                            <div className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs shadow sm:text-sm ${message.sender === "user" ? "rounded-tr-sm bg-white text-black" : "rounded-tl-sm border border-[#2a2a2a] bg-[#141414] text-white"}`}>
                                                <pre className="whitespace-pre-wrap break-words font-sans leading-relaxed">{renderWhatsAppText(message.text)}</pre>
                                                <div className={`mt-1 text-right text-[10px] ${message.sender === "user" ? "text-black/60" : "text-[#737373]"}`}>{message.time}</div>
                                            </div>
                                        </div>
                                    ))}
                                    {isTyping && <div className="flex justify-start"><div className="flex items-center gap-1.5 rounded-2xl border border-[#2a2a2a] bg-[#141414] px-4 py-3 text-xs text-[#a3a3a3]"><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white" /><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white [animation-delay:150ms]" /><span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white [animation-delay:300ms]" /></div></div>}
                                    <div ref={chatEndRef} />
                                </div>

                                <form onSubmit={(event) => { event.preventDefault(); handleSendDemo(); }} className="flex items-center gap-2 border-t border-[#222] bg-[#0f0f0f] p-3">
                                    <input value={chatInput} onChange={(event) => setChatInput(event.target.value)} disabled={isTyping} placeholder="Ketik perintah, contoh: .menu" className="min-w-0 flex-1 rounded-xl border border-[#222] bg-[#161616] px-4 py-2.5 text-sm text-white outline-none placeholder:text-[#737373] focus:border-white disabled:opacity-50" />
                                    <button type="submit" disabled={isTyping || !chatInput.trim()} aria-label="Kirim pesan simulasi" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-black transition hover:bg-[#e5e5e5] disabled:opacity-50"><Send className="h-4 w-4" /></button>
                                </form>
                            </div>
                            <p className="mt-2 text-xs text-[#737373]">Uptime dan jumlah perintah pada halaman ini hanya menghitung aktivitas simulasi browser.</p>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="relative z-10 border-t border-[#222] bg-black">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-[#737373] sm:flex-row sm:px-6">
                    <p>© {new Date().getFullYear()} <span className="font-semibold text-white">SIGMA BOT</span>. Dikelola oleh Sigma.</p>
                    <a href={COBA_BOT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-white transition hover:underline"><span>Coba bot nya secara langsung</span><ExternalLink className="h-3.5 w-3.5" /></a>
                </div>
            </footer>
        </div>
    );
}