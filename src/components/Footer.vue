<script setup>
import { Facebook, Instagram, Twitter, MapPin, Phone, Video } from 'lucide-vue-next';
</script>

<template>
  <footer id="contacto" class="bg-gray-900 text-gray-300 py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
      
      <div class="col-span-1 md:col-span-2">
        <div class="flex items-center gap-3 mb-6">
          <img 
            src="/image/innovacion-humana-logo.webp" 
            alt="Logo Innovación Humana" 
            class="h-10 w-auto brightness-0 invert" 
          />
        </div>
        <p class="text-gray-400 max-w-sm mb-6">
          Trabajando juntos por un municipio seguro, próspero y lleno de oportunidades para cada familia alteña.
        </p>
        <div class="flex space-x-4">
          <a href="#" class="p-2 bg-gray-800 rounded-full hover:bg-brand-primary hover:text-white transition-colors"><Facebook class="w-5 h-5" /></a>
          <a href="#" class="p-2 bg-gray-800 rounded-full hover:bg-brand-primary hover:text-white transition-colors"><Instagram class="w-5 h-5" /></a>
          <a href="#" class="p-2 bg-gray-800 rounded-full hover:bg-brand-primary hover:text-white transition-colors"><Video class="w-5 h-5" /></a>
        </div>
      </div>

      <div>
        <h4 class="text-white font-bold mb-6 uppercase text-sm tracking-wider">La Campaña</h4>
        <ul class="space-y-3">
          <li><a href="#inicio" class="hover:text-brand-secondary transition-colors">Inicio</a></li>
          <li><a href="#propuestas" class="hover:text-brand-secondary transition-colors">Plan de Gobierno</a></li>
          <li><a href="#alcalde" class="hover:text-brand-secondary transition-colors">Biografía</a></li>
          <li><a href="#" class="hover:text-brand-secondary transition-colors">Ser Voluntario</a></li>
        </ul>
      </div>

      <div>
        <h4 class="text-white font-bold mb-6 uppercase text-sm tracking-wider">Contacto</h4>
        <ul class="space-y-4">
          <li class="flex items-start">
            <MapPin class="w-5 h-5 text-brand-primary mr-3 mt-1 flex-shrink-0" />
            <span>Casa de Campaña Central, El Alto, Bolivia</span>
          </li>
          <li class="flex items-center">
            <Phone class="w-5 h-5 text-brand-primary mr-3 flex-shrink-0" />
            <span>+591 70000000</span>
          </li>
        </ul>
      </div>
    </div>
    
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
      &copy; {{ new Date().getFullYear() }} Innovación Humana - El Alto. Todos los derechos reservados.
    </div>
  </footer>
</template>