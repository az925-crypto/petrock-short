#!/usr/bin/env python3
"""Build clause-anchored words.json for petrock from ffmpeg silencedetect spans.
The voice is 92.10775 s; these spans were measured with silencedetect (n=-32dB d=0.18).
Clauses that share a natural pause span are split by syllable weight; words inside a
clause are distributed by syllable weight with a small bonus for punctuation."""
import json, re

# clause text -> (start, end) in voice seconds. Consecutive clauses sharing the same
# span are split proportionally (a single spoken run covering several short clauses).
CLAUSES = [
    ("Pria ini memasukkan batu kerikil biasa ke dalam kotak kardus,", 0.000, 3.690),
    ("menjualnya hampir empat dolar,", 3.930, 5.754),
    ("dan langsung jadi miliarder dalam hitungan bulan.", 5.974, 8.226),
    ("Semuanya berawal saat teman-teman Gary Dahl mengeluh betapa ribetnya merawat hewan peliharaan.", 9.121, 14.093),
    ("Harus diberi makan,", 14.555, 18.912),
    ("dimandikan,", 14.555, 18.912),
    ("dan dibersihkan kotorannya setiap hari.", 14.555, 18.912),
    ("Gary lalu bercanda,", 19.289, 21.045),
    ('"Hewan peliharaan terbaik itu batu.', 21.430, 23.283),
    ('Nggak pernah sakit dan nggak pernah minta makan!"', 23.636, 25.873),
    ("Teman-temannya tertawa terbahak-bahak,", 26.390, 28.166),
    ("mengira itu cuma lelucon biasa.", 28.447, 31.619),
    ("Tapi Gary serius.", 32.026, 35.216),
    ("Dia membeli batu pantai mulus seharga satu sen per buah.", 32.026, 35.216),
    ("Dia membuatkan kotak kardus berlubang udara lengkap dengan alas jerami,", 35.625, 39.367),
    ("persis kandang hewan sungguhan.", 39.661, 41.143),
    ("Di dalamnya,", 41.634, 42.315),
    ("dia selipkan buku panduan tiga puluh enam halaman cara melatih batu.", 42.528, 46.383),
    ('Mulai dari perintah "duduk",', 46.786, 49.119),
    ('"diam",', 49.378, 49.997),
    ('sampai trik "pura-pura mati" yang langsung berhasil di percobaan pertama.', 50.236, 53.458),
    ("Lalu dia menjual batu kerikil itu seharga hampir empat dolar per kotak.", 53.914, 58.141),
    ("Orang-orang mengira tidak akan ada yang cukup gila untuk membeli batu biasa.", 58.599, 62.212),
    ("Ternyata?", 62.656, 63.236),
    ("Dalam dua bulan,", 63.589, 67.713),
    ("penjualannya meledak sampai sepuluh ribu kotak per hari.", 63.589, 67.713),
    ("Satu kotak laku.", 68.076, 69.162),
    ("Lalu seratus ribu.", 69.469, 70.444),
    ("Lalu satu setengah juta batu terjual habis sebelum akhir tahun.", 70.751, 74.195),
    ("Modal satu sen berubah menjadi jutaan dolar,", 74.589, 77.475),
    ("membuat Gary langsung jadi miliarder mendadak.", 77.758, 80.088),
    ("Rahasianya bukan pada batunya,", 80.537, 82.184),
    ("tapi pada kemasan dan lelucon yang bikin orang tertawa.", 82.512, 85.407),
    ("Dia membuktikan satu hal:", 85.851, 87.156),
    ("kamu bahkan bisa menjual batu biasa,", 87.594, 89.567),
    ("asal tahu cara membungkus ceritanya.", 89.905, 91.876),
]

def syl(w):
    return max(1, len(re.findall(r"[aiueo]+", w.lower())))

def weight(text):
    return sum(syl(w) + (0.8 if re.search(r"[,.;:?!]$", w) else 0) for w in text.split())

# group consecutive clauses that share the exact same (start,end) window
out, i = [], 0
while i < len(CLAUSES):
    j = i
    while j + 1 < len(CLAUSES) and CLAUSES[j + 1][1:] == CLAUSES[i][1:]:
        j += 1
    group = CLAUSES[i:j + 1]
    s0, e0 = group[0][1], group[0][2]
    total = sum(weight(t) for t, _, _ in group)
    t = s0
    for n, (text, _, _) in enumerate(group):
        w = weight(text)
        end = e0 if n == len(group) - 1 else t + (e0 - s0) * w / total
        words = text.split()
        ww = [syl(x) + (0.8 if re.search(r"[,.;:?!]$", x) else 0) for x in words]
        tw = sum(ww)
        u = t
        for k, word in enumerate(words):
            we = end if k == len(words) - 1 else u + (end - t) * ww[k] / tw
            out.append({"w": word, "s": round(u, 3), "e": round(max(u + 0.04, we), 3)})
            u = we
        t = end
    i = j + 1

json.dump(out, open("/tmp/opencode/petrock/words.json", "w"), ensure_ascii=False, indent=0)
print(len(out), "words; last ends", out[-1]["e"])
print(" ".join(x["w"] for x in out))
