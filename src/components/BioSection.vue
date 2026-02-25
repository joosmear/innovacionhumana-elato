<script setup>
import { CheckCircle2 } from 'lucide-vue-next';
</script>

<template>
  <section id="alcalde" class="py-24 bg-brand-dark text-white relative overflow-hidden">
    <div class="absolute top-0 right-0 w-1/2 h-full bg-brand-primary-dark/20 transform skew-x-12 translate-x-20"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="flex flex-col md:flex-row items-center gap-16">
        
        <div class="aspect-[4/5] rounded-3xl overflow-hidden border-4 border-brand-primary shadow-2xl">
          <img 
            src="/image/freddy-mamani.webp" 
            alt="Fredy Mamani - Candidato a Alcalde de El Alto" 
            class="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div class="w-full md:w-1/2">
          <h2 class="text-brand-primary font-bold tracking-wide uppercase text-sm mb-2">Conoce al Candidato</h2>
          <h3 class="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
            Un Alteño <br/>
            <span class="text-brand-secondary">Comprometido con su Gente</span>
          </h3>
          <p class="text-gray-300 text-lg mb-8 leading-relaxed">
            Nacido y criado en las calles de nuestra valerosa ciudad, conoce de primera mano las necesidades de nuestros barrios. Su visión es clara: convertir a El Alto en el motor de desarrollo del país.
          </p>
          
          <ul class="space-y-4 mb-8">
            <li class="flex items-center text-gray-200">
              <CheckCircle2 class="text-brand-primary w-6 h-6 mr-3 flex-shrink-0" />
              <span>Experiencia en gestión pública transparente.</span>
            </li>
            <li class="flex items-center text-gray-200">
              <CheckCircle2 class="text-brand-primary w-6 h-6 mr-3 flex-shrink-0" />
              <span>Trabajo conjunto con juntas vecinales.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>