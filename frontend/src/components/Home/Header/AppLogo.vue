<template>
  <router-link to="/" class="flex items-center gap-2 group">
    
    <!--Contenedor para  -->
    <div :class="iconSizeClass" class="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-lg">
      
      <svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" x="0px" y="0px"
        viewBox="0 0 800 800" xml:space="preserve">
        
        <!--Corchetes del logo-->
        <path d="M250 150 H150 V650 H275 V580 H220 V220 H275 V150 Z"
        :fill="colors.bracket"></path>

        <path 
          d="M550 150 H650 V650 H525 V580 H580 V220 H525 V150 Z" 
          :fill="colors.bracket" 
        />

        <!--Letra L-->
        <path d="M325 250 V550 H480 V490 H380 V250 H350 Z" 
          :fill="colors.letter" 
        />
      </svg>
    </div>
    
    <!--Texto del logo-->
    <span 
      v-if="showText" 
      class="text-xl font-bold hidden sm:inline "
      :class="[colors.textClass]"
    >
      Logic Lens
    </span>
  </router-link>
</template>

<script setup>
import { computed } from 'vue'; //Computed crea propiedades reactivas basadas en otras propiedades

//variable para definir las propiedades del componente 
const props = defineProps({ //defineProps es una funcion nativa de vue, declara propiedades a usar en props

  /**@type {String} define el esquema de color a usar*/
  scheme: {
    type: String,
    default: 'bicolor-dark',
    validator: (value) => ['monochrome-dark', 'bicolor-dark', 'monochrome-light', 'bicolor-light'].includes(value)
  },
  /**@type {Boolean}  para mostrar o quitar texto*/
  showText: {
    type: Boolean,
    default: true,
  },
  /** @type {String} el tamaño del logotipo */
  iconSizeClass: { 
    type: String,
    default: 'w-10 h-10', // Tamaño por defecto (ej. 40px x 40px)
  }
});

const colorMap = {
  //Fondos claros (Dark text)
  'monochrome-dark': {bracket: '#000000', letter: '#000000', textClass: 'text-gray-900'},
  'bicolor-dark': {bracket: '#2868DB', letter: 'text-gray-900', textClass: 'text-gray-900'},

  //Fondos oscuros (Light text)
  'monochrome-light': {bracket: '#FFFFFF', letter: '#FFFFFF', textClass: 'text-white'},
  'bicolor-light': {bracket: '#60A5FA', letter: 'text-white', textClass: 'text-white'},
};

// Propiedad computada que devuelve el objeto de colores a usar en el template
const colors = computed(()=>{
  //obtiene el objeto de colores mediante la llave de scheme
  return colorMap[props.scheme];
});
</script>

<style scoped>
  /* estilos del SVG específicos */
.st1 { font-family: Verdana, Geneva, Tahoma, sans-serif; font-weight: bold; }
.st2 { font-size: 576.6443px; }
.st3 { font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;}
.st4 { font-size: 400px; }
.st5 { letter-spacing: 20px; }
</style>