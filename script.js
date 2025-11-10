document.addEventListener('DOMContentLoaded', () => {
    // --- Elemen DOM Utama ---
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const primaryNavigation = document.querySelector('#primary-navigation');
    const mobileBottomButton = document.querySelector('.mobile-bottom-button');
    const spreadOptions = document.querySelectorAll('.select-spread');
    const tarotReadingArea = document.getElementById('tarot-reading-area');
    const questionInput = document.getElementById('question-input');
    const drawCardsButton = document.getElementById('draw-cards-button');
    const drawnCardsContainer = document.getElementById('drawn-cards');
    const readingResultDiv = document.getElementById('reading-result');
    const resetReadingButton = document.getElementById('reset-reading');
    const spreadsSection = document.getElementById('spreads');
    const footer = document.querySelector('footer');

    // --- Variabel Logika Tarot ---
    let currentSpreadType = '';
    let cardsToDraw = 0;

    // Data Kartu Tarot (Total 78 Kartu)
    // PENTING: Anda harus mengganti 'placeholder.jpg' dengan nama file gambar yang sebenarnya
    // dan membuat/memotong 78 gambar kartu dari aset yang Anda berikan, lalu letakkan di images/tarot-cards/
    const majorArcana = [
        { name: 'The Fool', img: '0-fool.jpg', meaning: 'Awal baru, spontanitas, lompatan keyakinan.' },
        { name: 'The Magician', img: '1-magician.jpg', meaning: 'Kekuatan, keterampilan, manifestasi ide.' },
        { name: 'The High Priestess', img: '2-high-priestess.jpg', meaning: 'Intuisi, misteri, kebijaksanaan tersembunyi.' },
        { name: 'The Empress', img: '3-empress.jpg', meaning: 'Kesuburan, keindahan, kelimpahan, keibuan.' },
        { name: 'The Emperor', img: '4-emperor.jpg', meaning: 'Otoritas, struktur, kendali, ayah.' },
        { name: 'The Hierophant', img: '5-hierophant.jpg', meaning: 'Tradisi, nilai-nilai, bimbingan spiritual, konformitas.' },
        { name: 'The Lovers', img: '6-lovers.jpg', meaning: 'Hubungan, pilihan, nilai-nilai, harmoni.' },
        { name: 'The Chariot', img: '7-chariot.jpg', meaning: 'Keinginan, kemenangan, kendali diri, tekad.' },
        { name: 'Strength', img: '8-strength.jpg', meaning: 'Kekuatan batin, keberanian, kesabaran.' },
        { name: 'The Hermit', img: '9-hermit.jpg', meaning: 'Introspeksi, pencarian jiwa, kesendirian.' },
        { name: 'Wheel of Fortune', img: '10-wheel-of-fortune.jpg', meaning: 'Perubahan, takdir, siklus, keberuntungan.' },
        { name: 'Justice', img: '11-justice.jpg', meaning: 'Keadilan, kebenaran, konsekuensi, keseimbangan.' },
        { name: 'The Hanged Man', img: '12-hanged-man.jpg', meaning: 'Pengorbanan, perspektif baru, penundaan.' },
        { name: 'Death', img: '13-death.jpg', meaning: 'Akhir, transformasi, pelepasan, perubahan besar.' },
        { name: 'Temperance', img: '14-temperance.jpg', meaning: 'Keseimbangan, moderasi, harmoni, kesabaran.' },
        { name: 'The Devil', img: '15-devil.jpg', meaning: 'Penahanan, godaan, materialisme, keterikatan.' },
        { name: 'The Tower', img: '16-tower.jpg', meaning: 'Bencana, kehancuran, kebangkitan tiba-tiba.' },
        { name: 'The Star', img: '17-star.jpg', meaning: 'Harapan, inspirasi, ketenangan, pembaruan.' },
        { name: 'The Moon', img: '18-moon.jpg', meaning: 'Ilusi, intuisi, ketidaksadaran, ketakutan.' },
        { name: 'The Sun', img: '19-sun.jpg', meaning: 'Kegembiraan, kesuksesan, vitalitas, pencerahan.' }, // BISA DICROP DARI IMAGE 2/3
        { name: 'Judgement', img: '20-judgement.jpg', meaning: 'Panggilan, kebangkitan, penilaian diri, penyelesaian.' },
        { name: 'The World', img: '21-world.jpg', meaning: 'Penyelesaian, integrasi, pencapaian, perjalanan.' }
    ];

    const minorArcana = [
        // Swords (Elemen Udara - Pikiran/Konflik)
        { name: 'Ace of Swords', img: 'swords-ace.jpg', meaning: 'Ide baru, kejelasan, terobosan mental.' },
        { name: 'Two of Swords', img: 'swords-2.jpg', meaning: 'Keputusan sulit, dilema, menghindari konflik.' },
        { name: 'Three of Swords', img: 'swords-3.jpg', meaning: 'Patah hati, kesedihan, kekecewaan emosional.' }, // BISA DICROP DARI IMAGE 2/4
        { name: 'Four of Swords', img: 'swords-4.jpg', meaning: 'Istirahat, pemulihan, meditasi, ketenangan.' },
        { name: 'Five of Swords', img: 'swords-5.jpg', meaning: 'Konflik, kekalahan, kemenangan yang menghancurkan.' },
        { name: 'Six of Swords', img: 'swords-6.jpg', meaning: 'Bergerak maju, transisi, meninggalkan masa sulit.' },
        { name: 'Seven of Swords', img: 'swords-7.jpg', meaning: 'Penipuan, licik, strategi, mengambil jalan pintas.' },
        { name: 'Eight of Swords', img: 'swords-8.jpg', meaning: 'Terperangkap, pembatasan diri, ketidakberdayaan.' },
        { name: 'Nine of Swords', img: 'swords-9.jpg', meaning: 'Kecemasan, kekhawatiran, rasa bersalah, insomnia.' },
        { name: 'Ten of Swords', img: 'swords-10.jpg', meaning: 'Akhir yang menyakitkan, kehancuran, titik terendah.' },
        { name: 'Page of Swords', img: 'swords-page.jpg', meaning: 'Berita baru, rasa ingin tahu, semangat untuk ide.' },
        { name: 'Knight of Swords', img: 'swords-knight.jpg', meaning: 'Tindakan cepat, ambisi, agresif, tergesa-gesa.' },
        { name: 'Queen of Swords', img: 'swords-queen.jpg', meaning: 'Kemandirian, pikiran tajam, kejujuran, kebijaksanaan.' },
        { name: 'King of Swords', img: 'swords-king.jpg', meaning: 'Otoritas, intelektual, keadilan, kepala dingin.' },
        // Pentacles (Elemen Bumi - Materi/Keuangan)
        { name: 'Ace of Pentacles', img: 'pentacles-ace.jpg', meaning: 'Peluang baru finansial, kemakmuran, keamanan.' },
        { name: 'Two of Pentacles', img: 'pentacles-2.jpg', meaning: 'Keseimbangan, juggling tanggung jawab, fleksibilitas.' },
        { name: 'Three of Pentacles', img: 'pentacles-3.jpg', meaning: 'Kerja tim, kolaborasi, pembelajaran, kualitas.' },
        { name: 'Four of Pentacles', img: 'pentacles-4.jpg', meaning: 'Kepemilikan, konservasi, keamanan, ketamakan.' },
        { name: 'Five of Pentacles', img: 'pentacles-5.jpg', meaning: 'Kesulitan, kemiskinan, pengucilan, kehilangan.' },
        { name: 'Six of Pentacles', img: 'pentacles-6.jpg', meaning: 'Kebaikan, berbagi, memberi dan menerima, amal.' },
        { name: 'Seven of Pentacles', img: 'pentacles-7.jpg', meaning: 'Penilaian, investasi, kesabaran, menunggu hasil.' },
        { name: 'Eight of Pentacles', img: 'pentacles-8.jpg', meaning: 'Kerja keras, penguasaan, dedikasi, detail.' },
        { name: 'Nine of Pentacles', img: 'pentacles-9.jpg', meaning: 'Kemewahan, kemandirian, pencapaian material.' },
        { name: 'Ten of Pentacles', img: 'pentacles-10.jpg', meaning: 'Kekayaan, keluarga, warisan, keamanan jangka panjang.' },
        { name: 'Page of Pentacles', img: 'pentacles-page.jpg', meaning: 'Peluang baru, ambisi, belajar, pesan finansial.' },
        { name: 'Knight of Pentacles', img: 'pentacles-knight.jpg', meaning: 'Kesabaran, keandalan, kerja keras, lambat.' },
        { name: 'Queen of Pentacles', img: 'pentacles-queen.jpg', meaning: 'Nurturing, praktis, keamanan, Ibu Bumi.' },
        { name: 'King of Pentacles', img: 'pentacles-king.jpg', meaning: 'Kekayaan, kemapanan, kepemimpinan finansial.' },
        // Wands (Elemen Api - Energi/Aksi)
        { name: 'Ace of Wands', img: 'wands-ace.jpg', meaning: 'Inspirasi, ide baru, awal yang bersemangat, gairah.' },
        { name: 'Two of Wands', img: 'wands-2.jpg', meaning: 'Perencanaan, keputusan, potensi besar, eksplorasi.' },
        { name: 'Three of Wands', img: 'wands-3.jpg', meaning: 'Ekspansi, eksplorasi, keberhasilan di kejauhan.' },
        { name: 'Four of Wands', img: 'wands-4.jpg', meaning: 'Perayaan, harmoni, rumah, stabilitas.' },
        { name: 'Five of Wands', img: 'wands-5.jpg', meaning: 'Konflik kecil, persaingan, perbedaan pendapat.' },
        { name: 'Six of Wands', img: 'wands-6.jpg', meaning: 'Kemenangan, pengakuan publik, pawai sukses.' },
        { name: 'Seven of Wands', img: 'wands-7.jpg', meaning: 'Pertahanan, tantangan, keberanian, berdiri tegak.' },
        { name: 'Eight of Wands', img: 'wands-8.jpg', meaning: 'Tindakan cepat, gerakan, perjalanan, berita cepat.' },
        { name: 'Nine of Wands', img: 'wands-9.jpg', meaning: 'Ketahanan, pertahanan, ketekunan, siap bertarung.' },
        { name: 'Ten of Wands', img: 'wands-10.jpg', meaning: 'Beban berat, tanggung jawab berlebihan, penyelesaian.' },
        { name: 'Page of Wands', img: 'wands-page.jpg', meaning: 'Berita yang menyenangkan, antusiasme, pesan gairah.' },
        { name: 'Knight of Wands', img: 'wands-knight.jpg', meaning: 'Petualangan, energi tak terbatas, perubahan cepat, mendadak.' },
        { name: 'Queen of Wands', img: 'wands-queen.jpg', meaning: 'Keberanian, karisma, mandiri, menarik perhatian.' }, // BISA DICROP DARI IMAGE 2
        { name: 'King of Wands', img: 'wands-king.jpg', meaning: 'Kepemimpinan, visi, inspirasi, kewirausahaan.' },
        // Cups (Elemen Air - Emosi/Hubungan)
        { name: 'Ace of Cups', img: 'cups-ace.jpg', meaning: 'Emosi baru, cinta, intuisi, peluang spiritual.' },
        { name: 'Two of Cups', img: 'cups-2.jpg', meaning: 'Persatuan, kemitraan, cinta bersama, koneksi.' },
        { name: 'Three of Cups', img: 'cups-3.jpg', meaning: 'Perayaan, persahabatan, komunitas, kegembiraan.' },
        { name: 'Four of Cups', img: 'cups-4.jpg', meaning: 'Apatis, kontemplasi, kesempatan yang terlewat, bosan.' },
        { name: 'Five of Cups', img: 'cups-5.jpg', meaning: 'Penyesalan, kesedihan, kehilangan, fokus pada yang hilang.' },
        { name: 'Six of Cups', img: 'cups-6.jpg', meaning: 'Nostalgia, kenangan masa lalu, kepolosan, hadiah.' },
        { name: 'Seven of Cups', img: 'cups-7.jpg', meaning: 'Pilihan, ilusi, lamunan, imajinasi berlebihan.' },
        { name: 'Eight of Cups', img: 'cups-8.jpg', meaning: 'Melepaskan, mencari kebenaran, perjalanan spiritual.' },
        { name: 'Nine of Cups', img: 'cups-9.jpg', meaning: 'Keinginan terwujud, kepuasan, kemewahan, kesenangan.' },
        { name: 'Ten of Cups', img: 'cups-10.jpg', meaning: 'Kebahagiaan, harmoni keluarga, pemenuhan emosional.' },
        { name: 'Page of Cups', img: 'cups-page.jpg', meaning: 'Berita emosional, intuisi, kreativitas, sensitif.' },
        { name: 'Knight of Cups', img: 'cups-knight.jpg', meaning: 'Lamaran, tawaran, kedatangan romantis, idealis.' },
        { name: 'Queen of Cups', img: 'cups-queen.jpg', meaning: 'Empati, kasih sayang, intuisi, kebijaksanaan emosional.' },
        { name: 'King of Cups', img: 'cups-king.jpg', meaning: 'Ketenangan, kendali emosi, kebijaksanaan, diplomasi.' }
    ];

    // Dummy data for remaining cards (You MUST replace these with real images and meanings)
    // Saya akan menggunakan placeholder.jpg untuk kartu yang tidak terlihat jelas di gambar Anda.
    const remainingCardsDummy = [];
    const suits = ['swords', 'pentacles', 'wands', 'cups'];
    const ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'page', 'knight', 'queen', 'king']; // Ace sudah di atas
    
    suits.forEach(suit => {
        ranks.forEach(rank => {
            if (suit === 'swords' && ['3'].includes(rank)) return; // Already handled if crop possible
            if (suit === 'wands' && ['queen'].includes(rank)) return; // Already handled if crop possible
            remainingCardsDummy.push({ 
                name: `${rank.charAt(0).toUpperCase() + rank.slice(1)} of ${suit.charAt(0).toUpperCase() + suit.slice(1)}`, 
                img: `${suit}-${rank}.jpg`, 
                meaning: `Makna ${rank} dari ${suit} (TEMPORARY - Ganti dengan makna asli dan gambar)` 
            });
        });
    });

    const allCards = [...majorArcana, ...minorArcana];

    // --- Fungsi Bantuan ---
    
    // Fisher-Yates Shuffle
    function shuffleArray(array) {
        let newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }

    function displayReading(cards) {
        let resultHTML = '<h5><i class="fas fa-book-open"></i> Interpretasi Pembacaan Tarot Anda:</h5>';
        const question = questionInput.value.trim();
        resultHTML += `<p><strong>Pertanyaan Fokus Anda:</strong> "${question}"</p>`;
        resultHTML += '<hr style="border-color: var(--secondary-color); margin: 20px auto; width: 50%;">';

        cards.forEach((card, index) => {
            let positionMeaning = '';
            
            // Tentukan Makna Posisi Spread
            if (currentSpreadType === 'single') {
                positionMeaning = 'Wawasan Utama / Fokus Harian:';
            } else if (currentSpreadType === 'three') {
                if (index === 0) positionMeaning = 'Masa Lalu (Akar Masalah):';
                if (index === 1) positionMeaning = 'Masa Kini (Tindakan Saat Ini):';
                if (index === 2) positionMeaning = 'Masa Depan (Hasil Potensial):';
            } else if (currentSpreadType === 'celtic') {
                const celticPositions = [
                    '1. Situasi Saat Ini:', '2. Tantangan yang Dihadapi:', '3. Akar Masalah/Basis Situasi:', '4. Masa Lalu (Pengaruh Baru-baru Ini):',
                    '5. Potensi Terbaik/Kemungkinan Hasil:', '6. Masa Depan Dekat:', '7. Diri Anda (Perasaan/Sikap Anda):', '8. Lingkungan Anda (Orang Lain):',
                    '9. Harapan atau Ketakutan:', '10. Hasil Akhir:'
                ];
                positionMeaning = celticPositions[index] || `Kartu #${index + 1}:`;
            }

            // Tambahkan sedikit variasi acak (tegak vs terbalik)
            const isReversed = Math.random() < 0.35; // 35% kemungkinan terbalik
            const cardName = isReversed ? `${card.name} (Terbalik)` : card.name;
            let cardMeaning = card.meaning;
            if (isReversed) {
                 // Contoh sederhana untuk makna terbalik. Anda bisa mengembangkan ini.
                cardMeaning = `**MAKNA TERBALIK (Sederhana):** Aspek negatif atau terhambat dari ${card.meaning.toLowerCase().split(',')[0]}. Mungkin ada kebalikan atau blokade.`;
            }
            

            resultHTML += `
                <div>
                    <strong>${positionMeaning} ${cardName}</strong>
                    <p>${cardMeaning}</p>
                </div>
            `;
        });

        readingResultDiv.innerHTML = resultHTML;
        readingResultDiv.style.display = 'block';
        readingResultDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // --- Event Listeners ---

    // Navigasi Mobile
    mobileNavToggle.addEventListener('click', () => {
        const isExpanded = mobileNavToggle.getAttribute('aria-expanded') === 'true';
        mobileNavToggle.setAttribute('aria-expanded', !isExpanded);
        primaryNavigation.classList.toggle('active');
    });

    // Sembunyikan Nav Mobile saat Link Diklik
    primaryNavigation.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (primaryNavigation.classList.contains('active')) {
                mobileNavToggle.setAttribute('aria-expanded', 'false');
                primaryNavigation.classList.remove('active');
            }
        });
    });

    // Tampilkan/Sembunyikan Mobile Bottom Button
    const toggleMobileButtonVisibility = () => {
        if (window.innerWidth <= 768) { 
            const spreadsRect = spreadsSection.getBoundingClientRect();
            const footerRect = footer.getBoundingClientRect();

            // Sembunyikan tombol jika sudah di section spreads atau footer
            if (spreadsRect.top <= 0 && spreadsRect.bottom >= 0 || 
                footerRect.top <= window.innerHeight) {
                mobileBottomButton.classList.add('hidden');
            } else {
                mobileBottomButton.classList.remove('hidden');
            }
        } else {
            mobileBottomButton.classList.add('hidden');
        }
    };
    window.addEventListener('scroll', toggleMobileButtonVisibility);
    window.addEventListener('resize', toggleMobileButtonVisibility);
    toggleMobileButtonVisibility();

    // Pemilihan Jenis Spread
    spreadOptions.forEach(button => {
        button.addEventListener('click', (e) => {
            currentSpreadType = e.target.dataset.spread;
            document.querySelectorAll('.spread-options .spread-card').forEach(card => card.classList.remove('active-spread'));
            e.target.closest('.spread-card').classList.add('active-spread');

            switch (currentSpreadType) {
                case 'single': cardsToDraw = 1; break;
                case 'three': cardsToDraw = 3; break;
                case 'celtic': cardsToDraw = 10; break;
                default: cardsToDraw = 0;
            }

            tarotReadingArea.classList.remove('hidden');
            drawnCardsContainer.innerHTML = '';
            readingResultDiv.style.display = 'none';
            questionInput.value = '';
            questionInput.focus();
            tarotReadingArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // Proses Penarikan Kartu
    drawCardsButton.addEventListener('click', () => {
        if (!questionInput.value.trim() || questionInput.value.trim().length < 5) {
            alert('🚫 Silakan masukkan pertanyaan yang jelas (minimal 5 karakter) sebelum mengambil kartu.');
            return;
        }
        if (cardsToDraw === 0) {
            alert('🚫 Silakan pilih jenis pembacaan terlebih dahulu.');
            return;
        }

        drawnCardsContainer.innerHTML = '';
        readingResultDiv.style.display = 'none';
        
        const shuffledCards = shuffleArray(allCards);
        const selectedCards = shuffledCards.slice(0, cardsToDraw);

        // Membuat dan Menampilkan Kartu Terbalik
        selectedCards.forEach((cardData, index) => {
            const cardDiv = document.createElement('div');
            cardDiv.classList.add('tarot-card');
            
            // Set animasi delay berdasarkan index
            cardDiv.style.animationDelay = `${index * 0.2}s`;

            const cardBack = document.createElement('div');
            cardBack.classList.add('card-back');
            cardBack.innerHTML = `<i class="fas fa-star"></i>`; 

            const cardFront = document.createElement('div');
            cardFront.classList.add('card-front');
            const img = document.createElement('img');
            // Path: images/tarot-cards/nama_gambar.jpg
            img.src = `images/tarot-cards/${cardData.img}`; 
            img.alt = cardData.name;
            const p = document.createElement('p');
            p.textContent = cardData.name;
            cardFront.appendChild(img);
            cardFront.appendChild(p);

            cardDiv.appendChild(cardBack);
            cardDiv.appendChild(cardFront);
            drawnCardsContainer.appendChild(cardDiv);

            // Event untuk Flip Kartu
            cardDiv.addEventListener('click', () => {
                if (!cardDiv.classList.contains('flipped')) {
                    cardDiv.classList.add('flipped');
                    // Jika semua kartu sudah dibalik, tampilkan hasil
                    const allFlipped = Array.from(drawnCardsContainer.children).every(c => c.classList.contains('flipped'));
                    if (allFlipped) {
                        setTimeout(() => {
                            displayReading(selectedCards);
                        }, 1000); 
                    }
                }
            });
        });

        // Untuk spread 1 kartu, flip otomatis untuk kenyamanan
        if (cardsToDraw === 1) {
            setTimeout(() => {
                document.querySelector('.tarot-card').click();
            }, 1000);
        }
    });

    // Reset Pembacaan
    resetReadingButton.addEventListener('click', () => {
        tarotReadingArea.classList.add('hidden');
        drawnCardsContainer.innerHTML = '';
        readingResultDiv.style.display = 'none';
        questionInput.value = '';
        currentSpreadType = '';
        cardsToDraw = 0;
        document.querySelectorAll('.spread-options .spread-card').forEach(card => card.classList.remove('active-spread'));
        document.getElementById('spreads').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});