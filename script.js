tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            colors: {
                brand: {
                    blue: '#0B4EA2',
                    blueSoft: '#EEF4FC',
                    dark: '#111827',
                    muted: '#4B5563',
                    subtle: '#94A3B8'
                }
            }
        }
    }
};

// Jalankan interaksi halaman setelah struktur HTML selesai dimuat.
document.addEventListener('DOMContentLoaded', () => {
    const sopStepsData = {
        "01": {
            badge: "Tahap 01 • Admin / Front Desk",
            title: "Penerimaan Barang, Foto Before & E-Nota",
            pic: "PJ: Admin / CS",
            description: "Admin menyambut pelanggan, mendiagnosa material serta kerusakan bawaan, lalu menginput seluruh detail order ke aplikasi sistem internal agar tidak ada data yang mengandalkan ingatan.",
            financeNote: "Wajib menerbitkan nomor E-Nota resmi. Nominal harga, DP/Lunas, sisa tagihan, dan metode bayar (Cash, QRIS, Transfer) langsung tercatat. Dilarang membuat nota kosong.",
            checklist: [
                "Catat nama customer, nomor WhatsApp aktif, brand, jenis, warna & ukuran barang.",
                "Ambil Foto Before wajib (depan, kanan, kiri, belakang, atas, outsole, detail noda/defect).",
                "Re-konfirmasi jenis treatment, estimasi selesai, dan total biaya sebelum nota dikunci.",
                "Simpan bukti pembayaran QRIS/Transfer terhubung dengan ID Nota di sistem."
            ]
        },
        "02": {
            badge: "Tahap 02 • Admin & Teknisi",
            title: "Tagging, Lepas Tali & Sortir Outlet",
            pic: "PJ: Admin & Teknisi",
            description: "Setelah data lengkap di POS, barang dipasangi identitas fisik dan dipisahkan berdasarkan rak/keranjang outlet (seperti pemisahan Gajayana & Kusuma Bangsa) agar tidak pernah tercampur.",
            financeNote: "Satu nomor nota hanya berlaku untuk satu data transaksi di POS. Karyawan dilarang menghapus data transaksi yang salah input tanpa jejak audit & arahan PIC.",
            checklist: [
                "Pasang tag identitas sesuai nomor nota (format folder: NOMOR NOTA – NAMA – JENIS).",
                "Lepas tali sepatu dan simpan pada wadah terlabel agar tidak hilang saat pencucian.",
                "Pisahkan barang antar-outlet pada rak/keranjang yang berbeda.",
                "Ubah status di POS sistem internal menjadi 'Data Lengkap' → 'Menunggu Dikerjakan'."
            ]
        },
        "03": {
            badge: "Tahap 03 • Shoe Tech / Teknisi",
            title: "Verifikasi Teknisi & Eksekusi Treatment",
            pic: "PJ: Shoe Tech",
            description: "Teknisi (Shoe Tech) wajib melakukan verifikasi dan mencocokkan fisik sepatu dengan Foto Before sebelum menyentuh chemical. Pengerjaan dilakukan sesuai tingkat kompetensi masing-masing teknisi.",
            financeNote: "Penggunaan chemical produksi ACFA Labs dicatat terukur sesuai resep material untuk menjaga efisiensi biaya variabel (HPP) per pasang.",
            checklist: [
                "Cocokkan nomor nota, nama customer, layanan, dan Foto Before sebelum pengerjaan.",
                "Jika kondisi fisik berbeda dari nota, hentikan proses & kirim laporan [ISSUE] ke PIC.",
                "Ambil Foto Process untuk pekerjaan khusus (Reglue, Recolour, Jahit, atau reparasi berat).",
                "Lapor selesai dengan format [DONE] agar masuk antrean Quality Control."
            ]
        },
        "04": {
            badge: "Tahap 04 • Titik Kritis Quality Control",
            title: "Audit 8 Poin Checklist QC & Foto After",
            pic: "PJ: QC / PIC Operasional",
            description: "Gerbang inspeksi ketat membandingkan hasil akhir dengan Foto Before. Pengerjaan ulang (re-treatment) dicatat terpisah sebagai bahan evaluasi kualitas dan KPI teknisi.",
            financeNote: "Mencegah biaya komplain dan refund akibat hasil pengerjaan yang tidak sesuai standar sebelum barang kembali ke tangan pelanggan.",
            checklist: [
                "Periksa kesesuaian treatment dengan nota, kelengkapan pasangan, dan pemasangan tali.",
                "Pastikan tidak ada sisa chemical, lem, atau tisu yang tertinggal pada barang.",
                "Ambil Foto After yang terang dan jelas untuk dibandingkan dengan Foto Before.",
                "Jika belum lolos: kembalikan ke Tahap 03 (Re-Treatment). Jika lolos: ubah status ke 'Selesai'."
            ]
        },
        "05": {
            badge: "Tahap 05 • Titik Kritis Pelunasan & Serah Terima",
            title: "Packaging, Follow-Up WA & Pelunasan Kasir",
            pic: "PJ: Admin & Helper",
            description: "Barang yang lolos QC dikemas rapi, kemudian Admin menghubungi pelanggan via WhatsApp berdasarkan status POS (bukan ingatan) untuk pengambilan di toko atau pengantaran kurir Helper.",
            financeNote: "Sebelum barang diserahkan, Admin wajib memverifikasi status pembayaran LUNAS di POS. Untuk pengiriman COD, kurir Helper wajib menyetor uang dan bukti serah terima.",
            checklist: [
                "Kemas sepatu/item lengkap dengan parfum, silica gel, dan kemasan beridentitas ACFA.",
                "Hubungi pelanggan sesuai daftar status 'Selesai' di sistem internal & catat hasil follow-up.",
                "Verifikasi pelunasan sisa tagihan (Tunai/QRIS/Transfer) saat pengambilan/pengantaran.",
                "Perbarui status di POS menjadi 'Sudah Diambil'."
            ]
        },
        "06": {
            badge: "Tahap 06 • Admin Finance & PIC",
            title: "Setoran 2x Sehari, Handover Shift & Laporan Laba",
            pic: "PJ: Admin Finance & PIC",
            description: "Penutupan siklus harian yang menggabungkan pengecekan fisik barang di rak, berita acara operan shift bertanda tangan, serta rekonsiliasi keuangan terpusat.",
            financeNote: "Wajib setoran 2 kali sehari (termasuk sebelum operan shift & 10 menit sebelum closing). Admin Finance mencocokkan kas fisik, mutasi QRIS/bank, dan laba bersih outlet.",
            checklist: [
                "Lakukan rekap transaksi & penyetoran dana 2 kali sehari lengkap dengan bukti setor.",
                "Cocokkan saldo kas awal + pemasukan tunai - pengeluaran kecil dengan uang fisik di laci.",
                "Lakukan handover shift 5–10 menit sebelum jam pulang (cek barang pending, rak, & kas).",
                "Submit laporan harian ke PIC/Admin Finance untuk pemantauan omzet & laba real-time."
            ]
        }
    };

    const stepOrder = ["01", "02", "03", "04", "05", "06"];
    let currentStep = "01";
    let mainFlowPaths = [];
    let pulseAnimationId = null;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /**
     * HELPER: MEMBUAT LABEL PILL SVG YANG BERSIH DAN TIDAK BERTUMPUK
     */
    function createSvgPill(x, y, text, color, bgColor, borderColor) {
        const width = Math.max(120, text.length * 6.6 + 22);
        const height = 24;
        const rx = height / 2;
        return `
            <g transform="translate(${x}, ${y})">
                <rect x="${-width / 2}" y="${-height / 2}" width="${width}" height="${height}" rx="${rx}"
                      fill="${bgColor}" stroke="${borderColor}" stroke-width="1" />
                <text x="0" y="3.5" text-anchor="middle" fill="${color}"
                      font-family="Inter, sans-serif" font-size="11" font-weight="600">${text}</text>
            </g>
        `;
    }

    /**
     * MENGGAMBAR GARIS ALUR VERTIKAL, KONEKTOR KARTU SOP, DAN LOOP RE-TREATMENT
     */
    function buildWireflowGeometry() {
        const svg = document.getElementById('wireflow-svg');
        const guideLayer = document.getElementById('svg-guide-layer');
        const activeLayer = document.getElementById('svg-active-layer');
        const labelsLayer = document.getElementById('svg-labels-layer');
        const canvas = document.getElementById('kanvas-alur');

        if (!svg || !guideLayer || !activeLayer || !labelsLayer || !canvas) return;

        if (window.innerWidth < 1024) {
            guideLayer.innerHTML = '';
            activeLayer.innerHTML = '';
            labelsLayer.innerHTML = '';
            mainFlowPaths = [];
            return;
        }

        const cRect = canvas.getBoundingClientRect();
        svg.setAttribute('width', cRect.width);
        svg.setAttribute('height', cRect.height);

        const box = (id) => {
            const el = document.getElementById(id);
            if (!el) return null;
            const r = el.getBoundingClientRect();
            return {
                left: r.left - cRect.left,
                right: r.right - cRect.left,
                top: r.top - cRect.top,
                bottom: r.bottom - cRect.top,
                cx: (r.left - cRect.left) + r.width / 2,
                cy: (r.top - cRect.top) + r.height / 2
            };
        };

        const nodes = stepOrder.map(s => box(`node-${s}`));
        const cards = stepOrder.map(s => box(`card-${s}`));

        if (nodes.some(n => !n) || cards.some(c => !c)) return;

        const [n1, n2, n3, n4, n5, n6] = nodes;

        // 1. Garis Alur Utama Vertikal Lurus di Kolom sistem internal (01 -> 02 -> 03 -> 04 -> 05 -> 06)
        const vPath = (fromNode, toNode) => `M ${fromNode.cx} ${fromNode.bottom + 4} L ${toNode.cx} ${toNode.top - 7}`;

        const mainEdges = [
            { d: vPath(n1, n2), color: '#0B4EA2', marker: 'arr-blue', width: 2 },
            { d: vPath(n2, n3), color: '#0B4EA2', marker: 'arr-blue', width: 2 },
            { d: vPath(n3, n4), color: '#0B4EA2', marker: 'arr-blue', width: 2 },
            { d: vPath(n4, n5), color: '#059669', marker: 'arr-green', width: 2.2 },
            { d: vPath(n5, n6), color: '#0B4EA2', marker: 'arr-blue', width: 2 }
        ];

        // 2. Jalur Loop Gagal QC / Re-Treatment di Jalur Luar Kiri (04 -> 03, Merah)
        const loopX = Math.max(14, n4.left - 36);
        const yStartLoop = n4.cy;
        const yEndLoop = n3.cy;
        const rLoop = 14;
        const pLoop = `M ${n4.left - 4} ${yStartLoop}
                       L ${loopX + rLoop} ${yStartLoop}
                       Q ${loopX} ${yStartLoop} ${loopX} ${yStartLoop - rLoop}
                       L ${loopX} ${yEndLoop + rLoop}
                       Q ${loopX} ${yEndLoop} ${loopX + rLoop} ${yEndLoop}
                       L ${n3.left - 7} ${yEndLoop}`;

        // 3. Garis Penghubung Horizontal dari Layar POS ke Kartu SOP Kanan
        const cardConnectors = nodes.map((n, idx) => {
            const c = cards[idx];
            return {
                x1: n.right + 4,
                y1: n.cy,
                x2: c.left - 4,
                y2: c.cy,
                d: `M ${n.right + 4} ${n.cy} L ${c.left - 4} ${c.cy}`
            };
        });

        // Render Guide Layer (Bayangan garis tipis)
        let guideHTML = '';
        mainEdges.forEach(edge => {
            guideHTML += `<path d="${edge.d}" fill="none" stroke="#CBD5E1" stroke-width="${edge.width}" opacity="0.5" />`;
        });
        guideHTML += `<path d="${pLoop}" fill="none" stroke="#FECDD3" stroke-width="1.8" />`;
        cardConnectors.forEach(conn => {
            guideHTML += `<path d="${conn.d}" fill="none" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4 4" />`;
            guideHTML += `<circle cx="${conn.x1}" cy="${conn.y1}" r="3" fill="#FFFFFF" stroke="#0B4EA2" stroke-width="1.5" />`;
            guideHTML += `<circle cx="${conn.x2}" cy="${conn.y2}" r="3" fill="#0B4EA2" />`;
        });
        guideLayer.innerHTML = guideHTML;

        // Render Active Layer (Akan dianimasikan stroke-dashoffset saat scroll)
        let activeHTML = '';
        mainEdges.forEach((edge, idx) => {
            activeHTML += `<path id="active-edge-${idx}" d="${edge.d}" fill="none" stroke="${edge.color}" stroke-width="${edge.width}" marker-end="url(#${edge.marker})" class="wire-stroke" />`;
        });
        activeHTML += `<path id="active-edge-loop" d="${pLoop}" fill="none" stroke="#E11D48" stroke-width="1.85" marker-end="url(#arr-red)" class="wire-stroke" />`;
        activeLayer.innerHTML = activeHTML;

        // Render Label Pill Bersih di Ruang Kosong Antar Tahap
        const mid45Y = (n4.bottom + n5.top) / 2;
        const mid34Y = (n3.bottom + n4.top) / 2;
        labelsLayer.innerHTML =
            createSvgPill(n4.cx, mid45Y, 'Lolos QC → Lanjut Finished Goods', '#047857', '#ECFDF5', '#A7F3D0') +
            createSvgPill(loopX + 78, mid34Y, 'Belum Lolos → Re-treatment', '#BE123C', '#FFF1F2', '#FECDD3');

        // Simpan path aktif untuk animasi scroll & titik bergerak
        mainFlowPaths = mainEdges.map((_, idx) => document.getElementById(`active-edge-${idx}`)).filter(Boolean);
        const loopEl = document.getElementById('active-edge-loop');
        if (loopEl) mainFlowPaths.push(loopEl);

        mainFlowPaths.forEach(path => {
            const len = path.getTotalLength();
            path.dataset.length = len;
            if (!prefersReducedMotion) {
                path.style.strokeDasharray = len;
                path.style.strokeDashoffset = len;
            }
        });

        updateScrollStrokeReveal();
        startFlowTokenAnimation();
    }

    /**
     * ANIMASI 1: GARIS TERGAMBAR BERTAHAP SAAT HALAMAN DISCROLL
     */
    function updateScrollStrokeReveal() {
        if (prefersReducedMotion || mainFlowPaths.length === 0) return;

        const viewportTrigger = window.innerHeight * 0.78;

        mainFlowPaths.forEach(path => {
            const len = parseFloat(path.dataset.length || '0');
            if (!len) return;

            const rect = path.getBoundingClientRect();
            const startY = rect.top;
            const endY = rect.bottom;
            const span = Math.max(100, endY - startY);

            const progress = Math.min(1, Math.max(0, (viewportTrigger - startY) / span));
            path.style.strokeDashoffset = len * (1 - progress);
        });
    }

    /**
     * ANIMASI 2: SATU TITIK KECIL BERJALAN MENYUSURI ALUR UTAMA
     */
    function startFlowTokenAnimation() {
        if (pulseAnimationId) {
            cancelAnimationFrame(pulseAnimationId);
            pulseAnimationId = null;
        }

        const token = document.getElementById('flow-token');
        if (!token || prefersReducedMotion || window.innerWidth < 1024) {
            if (token) token.setAttribute('opacity', '0');
            return;
        }

        const sequencePaths = [0, 1, 2, 3, 4]
            .map(i => document.getElementById(`active-edge-${i}`))
            .filter(Boolean);

        if (sequencePaths.length === 0) return;

        const segmentLengths = sequencePaths.map(p => p.getTotalLength());
        const totalDistance = segmentLengths.reduce((acc, v) => acc + v, 0);
        const speedPxPerMs = 0.22;
        let startTime = null;

        function stepToken(timestamp) {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const cycleDistance = (elapsed * speedPxPerMs) % (totalDistance + 160);

            if (cycleDistance > totalDistance) {
                token.setAttribute('opacity', '0');
            } else {
                let accum = 0;
                for (let i = 0; i < sequencePaths.length; i++) {
                    const segLen = segmentLengths[i];
                    if (cycleDistance <= accum + segLen) {
                        const localDist = cycleDistance - accum;
                        const pt = sequencePaths[i].getPointAtLength(localDist);
                        token.setAttribute('cx', pt.x);
                        token.setAttribute('cy', pt.y);
                        token.setAttribute('fill', i === 3 ? '#059669' : '#0B4EA2');
                        token.setAttribute('opacity', '0.95');
                        break;
                    }
                    accum += segLen;
                }
            }

            pulseAnimationId = requestAnimationFrame(stepToken);
        }

        pulseAnimationId = requestAnimationFrame(stepToken);
    }

    /**
     * ANIMASI 3: KEMUNCULAN BERTAHAP SAAT MASUK LAYAR
     */
    function initRevealObserver() {
        const items = document.querySelectorAll('.reveal-item');
        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            items.forEach(el => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        items.forEach(el => observer.observe(el));
    }

    /**
     * MODAL INTERAKTIF SAAT FRAME POS DIKLIK
     */
    const modal = document.getElementById('sop-modal');
    const modalCard = document.getElementById('sop-modal-card');
    const modalBadge = document.getElementById('modal-badge');
    const modalTitle = document.getElementById('modal-title');
    const modalPreview = document.getElementById('modal-preview');
    const modalDesc = document.getElementById('modal-desc');
    const modalFinance = document.getElementById('modal-finance');
    const modalChecklist = document.getElementById('modal-checklist');
    const modalPic = document.getElementById('modal-pic');

    function openStepModal(stepKey) {
        const data = sopStepsData[stepKey];
        if (!data) return;

        currentStep = stepKey;
        modalBadge.textContent = data.badge;
        modalTitle.textContent = data.title;
        modalDesc.textContent = data.description;
        modalFinance.textContent = data.financeNote;
        modalPic.textContent = data.pic;

        // Salin slot foto dari kartu tahap terkait agar perubahan src pada HTML langsung sinkron ke modal
        const sourceFrame = document.getElementById(`node-${stepKey}`);
        if (sourceFrame && modalPreview) {
            modalPreview.innerHTML = sourceFrame.innerHTML;
            const actionLink = modalPreview.querySelector('span.group-hover\\:underline');
            if (actionLink) actionLink.remove();
            const img = modalPreview.querySelector('img.slot-photo');
            if (img && img.getAttribute('src')) {
                img.style.display = 'block';
            }
        }

        modalChecklist.innerHTML = data.checklist.map(item => `
            <li class="flex items-start gap-2.5 bg-slate-50 border border-slate-200/70 rounded-lg px-3 py-2">
                <span class="text-brand-blue font-bold mt-0.5">&#10003;</span>
                <span>${item}</span>
            </li>
        `).join('');

        modal.classList.remove('hidden');
        modal.classList.add('flex');
        requestAnimationFrame(() => {
            modal.classList.remove('opacity-0');
            modalCard.classList.remove('scale-95');
            modalCard.classList.add('scale-100');
        });
    }

    function closeStepModal() {
        modal.classList.add('opacity-0');
        modalCard.classList.remove('scale-100');
        modalCard.classList.add('scale-95');
        setTimeout(() => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }, 200);
    }

    document.querySelectorAll('.app-frame').forEach(node => {
        node.addEventListener('click', () => {
            openStepModal(node.getAttribute('data-step'));
        });
    });

    document.getElementById('close-modal').addEventListener('click', closeStepModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeStepModal();
    });

    document.addEventListener('keydown', (e) => {
        if (modal.classList.contains('hidden')) return;
        if (e.key === 'Escape') closeStepModal();
        if (e.key === 'ArrowRight') navigateModalStep(1);
        if (e.key === 'ArrowLeft') navigateModalStep(-1);
    });

    function navigateModalStep(direction) {
        const idx = stepOrder.indexOf(currentStep);
        const nextIdx = (idx + direction + stepOrder.length) % stepOrder.length;
        openStepModal(stepOrder[nextIdx]);
    }

    document.getElementById('prev-step-btn').addEventListener('click', () => navigateModalStep(-1));
    document.getElementById('next-step-btn').addEventListener('click', () => navigateModalStep(1));

    /**
     * UPDATE PROGRESS BAR & HIGHLIGHT TAHAP AKTIF SAAT SCROLL
     */
    const progressBar = document.getElementById('scroll-progress-bar');
    const stageElements = stepOrder.map(s => document.getElementById(`stage-${s}`)).filter(Boolean);

    function updateScrollProgressAndActiveStage() {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

        if (progressBar) {
            progressBar.style.transform = `scaleX(${progress})`;
        }

        if (window.innerWidth < 1024 || stageElements.length === 0) return;

        const focusY = window.innerHeight * 0.45;
        let closestStage = null;
        let closestDist = Infinity;

        stageElements.forEach(stage => {
            const rect = stage.getBoundingClientRect();
            const stageCenter = rect.top + rect.height / 2;
            const dist = Math.abs(stageCenter - focusY);
            if (rect.bottom > 80 && rect.top < window.innerHeight - 80 && dist < closestDist) {
                closestDist = dist;
                closestStage = stage;
            }
        });

        stageElements.forEach(stage => {
            stage.classList.toggle('is-active-stage', stage === closestStage);
        });
    }

    /**
     * ANIMASI 4: SMOOTH MOMENTUM SCROLL KHUSUS DESKTOP (60-144Hz FRIENDLY)
     */
    function initDesktopSmoothScroll() {
        const finePointer = window.matchMedia('(pointer: fine)').matches;
        if (prefersReducedMotion || !finePointer) return;

        let currentScroll = window.scrollY;
        let targetScroll = window.scrollY;
        let rafId = null;
        let lastFrameTime = 0;
        let isAnimating = false;

        const isDesktopMode = () => window.innerWidth >= 1024;

        function syncHtmlScrollBehavior() {
            document.documentElement.style.scrollBehavior = isDesktopMode() ? 'auto' : '';
        }

        function getMaxScroll() {
            return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        }

        function animateScroll(now) {
            if (!isDesktopMode()) {
                isAnimating = false;
                rafId = null;
                return;
            }

            const dt = lastFrameTime ? Math.min(0.05, (now - lastFrameTime) / 1000) : 0.016;
            lastFrameTime = now;

            // Interpolasi eksponensial agar kehalusan identik di semua refresh rate layar
            const factor = 1 - Math.exp(-9.5 * dt);
            currentScroll += (targetScroll - currentScroll) * factor;

            if (Math.abs(targetScroll - currentScroll) < 0.45) {
                currentScroll = targetScroll;
                window.scrollTo(0, currentScroll);
                updateScrollStrokeReveal();
                updateScrollProgressAndActiveStage();
                isAnimating = false;
                rafId = null;
                lastFrameTime = 0;
                return;
            }

            window.scrollTo(0, currentScroll);
            updateScrollStrokeReveal();
            updateScrollProgressAndActiveStage();
            rafId = requestAnimationFrame(animateScroll);
        }

        function startAnimation() {
            if (!isAnimating) {
                isAnimating = true;
                lastFrameTime = performance.now();
                rafId = requestAnimationFrame(animateScroll);
            }
        }

        syncHtmlScrollBehavior();

        window.addEventListener('wheel', (e) => {
            if (!isDesktopMode() || e.ctrlKey || e.metaKey) return;
            if (!modal.classList.contains('hidden')) return;

            e.preventDefault();

            let delta = e.deltaY;
            if (e.deltaMode === 1) delta *= 36;
            else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;

            if (!isAnimating) {
                currentScroll = window.scrollY;
                targetScroll = window.scrollY;
            }

            targetScroll = Math.max(0, Math.min(getMaxScroll(), targetScroll + delta));
            startAnimation();
        }, { passive: false });

        // Sinkronkan posisi bila user memakai scrollbar, keyboard, atau anchor
        window.addEventListener('scroll', () => {
            if (!isAnimating) {
                currentScroll = window.scrollY;
                targetScroll = window.scrollY;
            }
            updateScrollStrokeReveal();
            updateScrollProgressAndActiveStage();
        }, { passive: true });

        // Smooth scroll saat klik navigasi atau kartu tahap di desktop
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                if (!isDesktopMode()) return;
                const href = link.getAttribute('href');
                if (!href) return;

                let destY = 0;
                if (href !== '#') {
                    const targetEl = document.querySelector(href);
                    if (!targetEl) return;
                    const rect = targetEl.getBoundingClientRect();
                    destY = Math.max(0, Math.min(getMaxScroll(), window.scrollY + rect.top - 96));
                }

                e.preventDefault();
                currentScroll = window.scrollY;
                targetScroll = destY;
                startAnimation();
            });
        });

        window.addEventListener('resize', () => {
            syncHtmlScrollBehavior();
            targetScroll = Math.min(targetScroll, getMaxScroll());
            currentScroll = window.scrollY;
            if (!isDesktopMode() && rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
                isAnimating = false;
            }
        });
    }

    // Lifecycle Listeners
    window.addEventListener('load', () => {
        initRevealObserver();
        buildWireflowGeometry();
        updateScrollProgressAndActiveStage();
        initDesktopSmoothScroll();
        setTimeout(() => {
            buildWireflowGeometry();
            updateScrollProgressAndActiveStage();
        }, 350);
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            buildWireflowGeometry();
            updateScrollProgressAndActiveStage();
        }, 120);
    });
});
