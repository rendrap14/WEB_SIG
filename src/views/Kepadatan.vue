<template>
  <div class="kepadatan-page">
    <div class="hero-header py-5 text-white bg-primary" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
      <div class="container py-4">
        <nav aria-label="breadcrumb" class="mb-3">
          <ol class="breadcrumb mb-0">
            <li class="breadcrumb-item"><router-link to="/" class="text-white text-opacity-75 text-decoration-none">Beranda</router-link></li>
            <li class="breadcrumb-item active text-white" aria-current="page">Kepadatan Penduduk</li>
          </ol>
        </nav>
        <h1 class="display-5 fw-bold text-white mb-2">Peta Kepadatan Penduduk</h1>
        <p class="lead text-white-50 mb-0">Visualisasi tingkat kepadatan penduduk (jiwa/km²) di setiap kecamatan Kabupaten Kendal.</p>
      </div>
    </div>

    <div v-observe class="scroll-reveal">
      <StatisticsSection />
    </div>

    <section class="py-5 bg-white">
      <div class="container py-3">
        <div v-observe class="text-center mb-5 scroll-reveal">
          <span class="text-primary fw-bold text-uppercase small tracking-widest">Peta Tematik GIS</span>
          <h2 class="fw-bold display-6 mb-2">Visualisasi Peta Kepadatan Penduduk</h2>
          <p class="text-muted mx-auto" style="max-width: 700px;">
            Peta choropleth menampilkan tingkat kepadatan penduduk (jiwa/km²) di setiap kecamatan Kabupaten Kendal. Berdasarkan data BPS, Kecamatan Kendal memiliki kepadatan tertinggi sebesar 2.276 jiwa/km², sedangkan Kecamatan Singorojo memiliki kepadatan terendah sebesar 468 jiwa/km² dengan rata-rata kabupaten sebesar 1.072 jiwa/km².
          </p>
        </div>
        <div class="row g-4 align-items-center mb-5">
          <div class="col-lg-5">
            <div v-observe class="card border-0 shadow-sm rounded-4 p-4 bg-light h-100 scroll-reveal-left">
              <h4 class="fw-bold text-primary mb-3"><i class="fas fa-book-reader me-2"></i>Penjelasan Jurnal</h4>
              <p class="text-muted mb-0" style="line-height: 1.8;">
                Berdasarkan isi jurnal penelitian, peta kepadatan penduduk menunjukkan bahwa tingkat kepadatan antar kecamatan di Kabupaten Kendal tidak merata. Rata-rata kepadatan penduduk Kabupaten Kendal tercatat sebesar 1.072 jiwa/km². <strong>Kecamatan Kendal</strong> memiliki kepadatan penduduk tertinggi sebesar <strong>2.276 jiwa/km²</strong>, sedangkan <strong>Kecamatan Singorojo</strong> memiliki kepadatan terendah sebesar <strong>468 jiwa/km²</strong>. Kepadatan penduduk menunjukkan tingkat konsentrasi penduduk dalam suatu wilayah, yang digunakan bersama jumlah penduduk dan industri manufaktur untuk melihat karakteristik wilayah.
              </p>
            </div>
          </div>
          <div class="col-lg-7">
            <div v-observe class="card border-0 shadow-sm rounded-4 overflow-hidden h-100 scroll-reveal-right">
              <div class="card-body p-0" style="height: 400px;">
                <iframe src="maps-data/kepadatan/index.html" class="w-100 h-100 border-0" title="Peta Kepadatan Penduduk"></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-5 bg-light">
      <div v-observe class="container py-3 scroll-reveal">
        <DataTableSection 
          title="Tabel Statistik Kepadatan Penduduk Per Kecamatan"
          subtitle="Analisis perbandingan kepadatan jiwa per kilometer persegi"
          defaultSort="kepadatan"
        />
      </div>
    </section>
  </div>
</template>

<script>
import { defineComponent } from 'vue'
import StatisticsSection from './components/StatisticsSection.vue'
import DataTableSection from './components/DataTableSection.vue'

export default defineComponent({
  name: 'Kepadatan',
  components: {
    StatisticsSection,
    DataTableSection
  },
  directives: {
    observe: {
      mounted(el) {
        el.classList.add('hidden-reveal');
        const observer = new IntersectionObserver((entries, obs) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('active-reveal');
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.15 });
        observer.observe(el);
      }
    }
  }
})
</script>

<style scoped>
.hidden-reveal {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}
.scroll-reveal-left {
  transform: translateX(-50px);
}
.scroll-reveal-right {
  transform: translateX(50px);
}
.hidden-reveal.active-reveal {
  opacity: 1;
  transform: translate(0, 0);
}
</style>
