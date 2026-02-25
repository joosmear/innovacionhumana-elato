<script setup>
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import ProposalsSection from './components/ProposalsSection.vue'
import BioSection from './components/BioSection.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col font-sans bg-white selection:bg-brand-primary selection:text-white">
    <NavBar />
    
    <main class="flex-grow">
      <HeroSection />
      <ProposalsSection />
      <BioSection />
    </main>

    <Footer />
  </div>
</template>