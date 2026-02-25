<script setup>
import { ArrowRight, Users } from 'lucide-vue-next';
</script>

<template>
  <section id="inicio" class="relative bg-gray-50 overflow-hidden">
    <div class="absolute -top-24 -right-24 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl"></div>
    
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="pt-20 pb-24 md:pt-32 md:pb-36 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        <div>
          <div class="inline-block px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary font-bold text-sm mb-6">
            Elecciones Municipales El Alto
          </div>
          <h1 class="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 mb-6 leading-[1.1]">
            El Alto merece <br />
            una <span class="text-brand-primary">Innovación Humana</span>
          </h1>
          <p class="text-lg md:text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
            Creemos en un futuro donde cada habitante alteño pueda florecer en un entorno que prioriza la vida, el bienestar, y la innovación constante.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-4">
            <button class="flex items-center justify-center bg-brand-primary text-white px-8 py-3.5 rounded-full font-bold hover:bg-opacity-90 transition-all shadow-lg hover:shadow-brand-primary/30">
              Nuestras Propuestas
              <ArrowRight class="ml-2 w-5 h-5" />
            </button>
            <button class="flex items-center justify-center bg-white border-2 border-gray-200 text-gray-700 px-8 py-3.5 rounded-full font-bold hover:border-brand-primary hover:text-brand-primary transition-all">
              <Users class="mr-2 w-5 h-5" />
              Ser Voluntario
            </button>
          </div>
        </div>

        <div class="relative mt-10 md:mt-0">
          <div class="aspect-[4/5] md:aspect-square bg-gray-200 rounded-[2.5rem] overflow-hidden shadow-2xl relative border-8 border-white group">
            <img 
              src="/image/freddy_mamani_candidato.webp" 
              alt="Candidato a la Alcaldía de El Alto - Ciudad Humana" 
              class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
                  
            <div class="absolute inset-0 bg-gradient-to-t from-brand-dark/50 via-transparent to-transparent pointer-events-none"></div>
          </div>
          
          <div class="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce" style="animation-duration: 3s;">
            <div class="bg-green-100 p-3 rounded-full">
              <span class="text-green-600 font-bold text-xl">100%</span>
            </div>
            <div class="text-sm font-bold text-gray-700 leading-tight">
              Compromiso<br/>con El Alto
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>