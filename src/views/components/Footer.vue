<template>
  <div class="container-fluid footer bg-dark text-white py-5">
    <div class="container py-4">
      <div class="row g-5 mb-5 align-items-center">
        <div class="col-lg-7">
          <div class="newsletter-box">
            <h4 class="text-white mb-2">Kirim Pesan</h4>
            <p class="text-white-50 mb-3">Kirimkan pesan, pertanyaan, atau masukan Anda langsung ke email saya.</p>
            <div class="position-relative mx-auto">
              <input v-model="subscriberEmail" class="form-control w-100 py-3 ps-4 pe-5 rounded-pill border-0" type="text" placeholder="Tulis pesan Anda di sini...">
              <button @click="subscribe" type="button" class="btn btn-primary position-absolute top-0 end-0 py-2 px-4 mt-1 me-1 rounded-pill">Kirim Pesan</button>
            </div>
          </div>
        </div>
        <div class="col-lg-5">
          <div class="d-flex align-items-center justify-content-lg-end">
            <a class="btn btn-outline-light btn-md-square rounded-circle me-3" href="https://www.facebook.com/share/19zQqJnxmE/" target="_blank"><i class="fab fa-facebook-f"></i></a>
            <a class="btn btn-outline-light btn-md-square rounded-circle me-3" href="https://wa.me/6281290249319?s=t" target="_blank"><i class="fab fa-whatsapp"></i></a>
            <a class="btn btn-outline-light btn-md-square rounded-circle me-3" href="https://www.instagram.com/reirend__?utm_source=qr&knvt=YWt2d3o2MzF0c2Ux" target="_blank"><i class="fab fa-instagram"></i></a>
            <a class="btn btn-outline-light btn-md-square rounded-circle me-0" href="https://www.tiktok.com/@rend_aja14?_r=1&_t=ZS-9CFNvx16j0I" target="_blank"><i class="fab fa-tiktok"></i></a>
          </div>
        </div>
      </div>
      <hr class="border-secondary opacity-25 mb-5">
      <div class="row g-4">
        <div class="col-md-6 col-lg-6 col-xl-4">
          <div class="footer-item d-flex flex-column">
            <div class="d-flex align-items-center mb-3">
              <i class="fas fa-map-marked-alt text-primary fa-2x me-3"></i>
              <h3 class="text-white mb-0 fw-bold">SIG KENDAL</h3>
            </div>
            <p class="text-white-50 mb-3">Sistem Informasi Geografis Kabupaten Kendal menyediakan peta tematik dan analisis spasial komprehensif untuk mendukung perencanaan dan pembangunan wilayah.</p>
          </div>
        </div>
        <div class="col-md-6 col-lg-6 col-xl-2">
          <div class="footer-item d-flex flex-column">
            <h4 class="text-white mb-4 fs-5">Peta Tematik</h4>
            <router-link to="/kepadatan" class="text-white-50 mb-2 text-decoration-none">Kepadatan Penduduk</router-link>
            <router-link to="/penduduk" class="text-white-50 mb-2 text-decoration-none">Sebaran Penduduk</router-link>
            <router-link to="/industri" class="text-white-50 mb-2 text-decoration-none">Industri Manufaktur</router-link>
            <router-link to="/skor" class="text-white-50 mb-2 text-decoration-none">Skor Analisis</router-link>
          </div>
        </div>
        <div class="col-md-6 col-lg-6 col-xl-2">
          <div class="footer-item d-flex flex-column">
            <h4 class="text-white mb-4 fs-5">Navigasi Utama</h4>
            <router-link to="/" class="text-white-50 mb-2 text-decoration-none">Beranda</router-link>
            <router-link to="/analisis" class="text-white-50 mb-2 text-decoration-none">Analisis Spasial</router-link>
            <router-link to="/about" class="text-white-50 mb-2 text-decoration-none">Tentang Kami</router-link>
          </div>
        </div>
        <div class="col-md-6 col-lg-6 col-xl-4">
          <div class="footer-item d-flex flex-column">
            <h4 class="text-white mb-4 fs-5">Kontak &amp; Sekretariat</h4>
            <p class="text-white-50 mb-2"><i class="fa fa-map-marker-alt text-primary me-2"></i> Jl. Raya Kendal No. 1, Kabupaten Kendal, Jawa Tengah</p>
            <p class="text-white-50 mb-2"><i class="fas fa-envelope text-primary me-2"></i> carendraaldi@gmail.com</p>
            <p class="text-white-50 mb-0"><i class="fas fa-phone text-primary me-2"></i> +62 812-9024-9319</p>
          </div>
        </div>
      </div>
    </div>
    <div class="container-fluid copyright text-center py-4 bg-black bg-opacity-25 mt-4">
      <div class="container">
        <p class="mb-0 text-white-50">&copy; SIG KENDAL - Sistem Informasi Geografis Kabupaten Kendal. Dibuat oleh <strong>Carendra Aldiansyah</strong>. Hak Cipta Dilindungi.</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Footer',
  data() {
    return {
      subscriberEmail: ''
    }
  },
  methods: {
    subscribe() {
      if (!this.subscriberEmail) {
        alert('Silakan masukkan pesan Anda terlebih dahulu.');
        return;
      }
      window.location.href = `mailto:carendraaldi@gmail.com?subject=Pesan%20dari%20Portal%20SIG%20Kendal&body=${encodeURIComponent(this.subscriberEmail)}`;
    }
  }
}
</script>

<style scoped>
.footer a:hover {
  color: #fff !important;
}
</style>
