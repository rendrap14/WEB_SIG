export const kecamatanData = [
  { no: 1, kecamatan: 'Plantungan', penduduk: 34419, luas: 48.82, industri: 0, kepadatan: 705, skor: 5.3 },
  { no: 2, kecamatan: 'Sukorejo', penduduk: 61922, luas: 76.01, industri: 2, kepadatan: 815, skor: 25.0 },
  { no: 3, kecamatan: 'Pageruyung', penduduk: 37714, luas: 51.43, industri: 0, kepadatan: 733, skor: 7.8 },
  { no: 4, kecamatan: 'Patean', penduduk: 54610, luas: 93.94, industri: 3, kepadatan: 581, skor: 16.8 },
  { no: 5, kecamatan: 'Singorojo', penduduk: 55826, luas: 119.32, industri: 5, kepadatan: 468, skor: 16.5 },
  { no: 6, kecamatan: 'Limbangan', penduduk: 37001, luas: 71.72, industri: 6, kepadatan: 516, skor: 6.5 },
  { no: 7, kecamatan: 'Boja', penduduk: 89042, luas: 64.09, industri: 23, kepadatan: 1389, skor: 62.5 },
  { no: 8, kecamatan: 'Kaliwungu', penduduk: 69883, luas: 47.73, industri: 65, kepadatan: 1464, skor: 73.6 },
  { no: 9, kecamatan: 'Kaliwungu Selatan', penduduk: 55753, luas: 65.19, industri: 0, kepadatan: 855, skor: 21.0 },
  { no: 10, kecamatan: 'Brangsong', penduduk: 53516, luas: 34.54, industri: 5, kepadatan: 1549, skor: 34.8 },
  { no: 11, kecamatan: 'Pegandon', penduduk: 40173, luas: 31.12, industri: 0, kepadatan: 1291, skor: 19.5 },
  { no: 12, kecamatan: 'Ngampel', penduduk: 38209, luas: 33.88, industri: 1, kepadatan: 1128, skor: 15.8 },
  { no: 13, kecamatan: 'Gemuh', penduduk: 55905, luas: 38.17, industri: 4, kepadatan: 1465, skor: 34.2 },
  { no: 14, kecamatan: 'Ringinarum', penduduk: 38968, luas: 23.50, industri: 2, kepadatan: 1658, skor: 26.5 },
  { no: 15, kecamatan: 'Weleri', penduduk: 61803, luas: 30.28, industri: 2, kepadatan: 2041, skor: 47.3 },
  { no: 16, kecamatan: 'Rowosari', penduduk: 57256, luas: 32.64, industri: 1, kepadatan: 1754, skor: 38.8 },
  { no: 17, kecamatan: 'Kangkung', penduduk: 53793, luas: 38.98, industri: 1, kepadatan: 1380, skor: 29.9 },
  { no: 18, kecamatan: 'Cepiring', penduduk: 55426, luas: 30.08, industri: 3, kepadatan: 1843, skor: 40.3 },
  { no: 19, kecamatan: 'Patebon', penduduk: 62693, luas: 44.30, industri: 1, kepadatan: 1415, skor: 35.9 },
  { no: 20, kecamatan: 'Kendal', penduduk: 62571, data: 27.49, luas: 27.49, industri: 2, kepadatan: 2276, skor: 52.0 }
]

export const summaryStats = {
  totalPenduduk: kecamatanData.reduce((acc, curr) => acc + curr.penduduk, 0),
  totalLuas: Number(kecamatanData.reduce((acc, curr) => acc + curr.luas, 0).toFixed(2)),
  totalIndustri: kecamatanData.reduce((acc, curr) => acc + curr.industri, 0),
  totalKecamatan: kecamatanData.length,
  rataKepadatan: Math.round(kecamatanData.reduce((acc, curr) => acc + curr.kepadatan, 0) / kecamatanData.length)
}
