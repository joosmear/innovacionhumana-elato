<script setup>
import { ref } from 'vue';
import { Menu, X } from 'lucide-vue-next';

// Estado para el menú móvil
const isOpen = ref(false);
</script>

<template>
  <nav class="bg-white shadow-md sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-20">
        
        <div class="flex items-center">
          <a href="#inicio" class="flex-shrink-0 flex items-center gap-3">
            <img 
              src="/image/innovacion-humana-logo.webp" 
              alt="Logo Innovación Humana" 
              class="h-12 w-auto" 
            />
          </a>
        </div>
        
        <div class="hidden md:flex items-center space-x-8">
          <a href="#inicio" class="text-gray-600 font-medium hover:text-brand-primary transition-colors">Inicio</a>
          <a href="#propuestas" class="text-gray-600 font-medium hover:text-brand-primary transition-colors">Propuestas</a>
          <a href="#alcalde" class="text-gray-600 font-medium hover:text-brand-primary transition-colors">El Alcalde</a>
          <a href="#contacto" class="bg-brand-primary-dark text-white px-6 py-2.5 rounded-full font-bold shadow-md hover:bg-brand-primary transition-all hover:-translate-y-0.5">
            Únete a la campaña
          </a>
        </div>

        <div class="flex items-center md:hidden">
          <button @click="isOpen = !isOpen" class="text-gray-600 hover:text-brand-primary focus:outline-none">
            <Menu v-if="!isOpen" class="w-7 h-7" />
            <X v-else class="w-7 h-7" />
          </button>
        </div>
      </div>
    </div>

    <div v-show="isOpen" class="md:hidden bg-white border-t border-gray-100 shadow-lg absolute w-full">
      <div class="px-4 pt-2 pb-6 space-y-2 text-center">
        <a @click="isOpen = false" href="#inicio" class="block px-3 py-3 text-gray-700 font-medium hover:bg-gray-50 rounded-lg">Inicio</a>
        <a @click="isOpen = false" href="#propuestas" class="block px-3 py-3 text-gray-700 font-medium hover:bg-gray-50 rounded-lg">Propuestas</a>
        <a @click="isOpen = false" href="#alcalde" class="block px-3 py-3 text-gray-700 font-medium hover:bg-gray-50 rounded-lg">El Alcalde</a>
        <a @click="isOpen = false" href="#contacto" class="block w-full mt-4 bg-brand-primary-dark text-white px-5 py-3 rounded-full font-bold shadow-md hover:bg-brand-primary">
          Únete a la campaña
        </a>
      </div>
    </div>
  </nav>
</template>