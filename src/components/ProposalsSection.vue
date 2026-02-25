<script setup>
import { 
  GraduationCap, Bus, Leaf, Building, ShieldCheck, 
  Landmark, HeartPulse, Map, Smartphone, Briefcase, CheckCircle2 
} from 'lucide-vue-next';

const propuestas = [
  { 
    icon: GraduationCap, 
    title: 'Inteligente', 
    points: [
      'Escuelas más seguras y mejor equipadas.',
      'Desayuno escolar de calidad y a tiempo.',
      'Becas para nuestros mejores estudiantes.',
      'Colegio especializado para personas con discapacidad.'
    ] 
  },
  { 
    icon: Bus, 
    title: 'Moderna', 
    points: [
      'Transporte más ordenado sin trameaje, ni abusos.',
      'Rutas y horarios que sí se cumplen.',
      'Pasajes justos, definidos con estudios reales.',
      'Buses más seguros y accesibles para todos.'
    ] 
  },
  { 
    icon: Leaf, 
    title: 'Verde', 
    points: [
      'Barrios más limpios y ordenados.',
      'Menos basura y menos contaminación.',
      'Ríos recuperados y más áreas verdes.',
      'Aire más limpio, y más bienestar.'
    ] 
  },
  { 
    icon: Building, 
    title: 'Metropolitana', 
    points: [
      'El Alto integrado al desarrollo regional.',
      'Planificación con visión a futuro.',
      'Liderazgo Metropolitano.'
    ] 
  },
  { 
    icon: ShieldCheck, 
    title: 'Segura', 
    points: [
      'Barrios más seguros, de día y de noche.',
      'Espacios públicos bien iluminados y vigilados.',
      'Respuestas rápidas ante emergencias e incendios.',
      'Más oportunidades para personas con discapacidad y adultos mayores.'
    ] 
  },
  { 
    icon: Landmark, 
    title: 'Cultural', 
    points: [
      'Más espacios para la cultura alteña.',
      'Turismo que genera ingresos para los vecinos.',
      'Emprendimientos culturales y turísticos con apoyo real.'
    ] 
  },
  { 
    icon: HeartPulse, 
    title: 'Vital', 
    points: [
      'La salud llega a tu zona, no a tu hospital.',
      'Atención para mujeres, niños y familias.',
      'Más médicos y prevención.'
    ] 
  },
  { 
    icon: Map, 
    title: 'Planificada', 
    points: [
      'Nueva Ley de Uso de Suelo, clara y socializada.',
      'Reorganizar La Ceja junto a vecinos, gremiales y transporte.',
      'Regularizar el derecho propietario.',
      'Ampliar agua, luz y alcantarillado con orden.'
    ] 
  },
  { 
    icon: Smartphone, 
    title: 'Eficiente', 
    points: [
      'Trámites más rápidos, digitales y sin vueltas.',
      'Hacer gestiones desde el celular e internet.',
      'Menos filas, menos corrupción.',
      'Saber en qué estado está tu trámite, en tiempo real.'
    ] 
  },
  { 
    icon: Briefcase, 
    title: 'Productiva', 
    points: [
      'Taypi Qhatu, centro productivo de El Alto.',
      'Marca "Hecho en El Alto".',
      'Créditos para productores y emprendedores.',
      'Guarderías para hijos de gremiales en ferias.'
    ] 
  }
];
</script>

<template>
  <section id="propuestas" class="py-24 bg-brand-light">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-brand-primary-dark font-bold tracking-wide uppercase text-sm mb-2">Plan de Gobierno 2026 - 2031</h2>
        <h3 class="text-3xl md:text-4xl font-extrabold text-brand-dark">El Alto: Ciudad Moderna con Identidad</h3>
        <p class="mt-4 text-gray-600 font-medium">Un alcalde que sabe construir.</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="(item, index) in propuestas" :key="index" class="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group flex flex-col">
          
          <div class="flex items-center gap-4 mb-6">
            <div class="w-14 h-14 bg-brand-secondary/20 rounded-xl flex items-center justify-center group-hover:bg-brand-secondary transition-colors shrink-0">
              <component :is="item.icon" class="w-7 h-7 text-brand-secondary-dark" />
            </div>
            <h4 class="text-2xl font-bold text-brand-dark uppercase tracking-tight">{{ item.title }}</h4>
          </div>
          
          <ul class="space-y-3 flex-grow">
            <li v-for="(point, i) in item.points" :key="i" class="flex items-start">
              <CheckCircle2 class="w-5 h-5 text-brand-primary mr-3 mt-0.5 shrink-0" />
              <span class="text-gray-600 leading-snug">{{ point }}</span>
            </li>
          </ul>

        </div>
      </div>
    </div>
  </section>
</template>