<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { VueMonacoEditor } from '@guolao/vue-monaco-editor';
import AppLogo from '@/components/Home/Header/AppLogo.vue';
import axios from 'axios';

const route = useRoute();
const problemId = route.params.id;

// Estados
const problem = ref(null);
const code = ref('');
const language = ref('javascript');
const isRunning = ref(false);
const response = ref(null);
const editorRef = ref(null);

// Mapeo de lenguajes para Monaco
const monacoLanguage = computed(() => {
  const map = { cpp: 'cpp', python: 'python', javascript: 'javascript', java: 'java' };
  return map[language.value] || 'javascript';
});

const difficultyClass = computed(() => {
  const diff = problem.value?.difficulty?.toLowerCase();
  if (diff === 'fácil') return 'bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded';
  return 'bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-1 rounded';
});

const editorOptions = {
  automaticLayout: true,
  fontSize: 14,
  minimap: { enabled: false },
  padding: { top: 16 },
  scrollBeyondLastLine: false,
  lineNumbers: 'on',
  fontFamily: 'JetBrains Mono, Menlo, Monaco, Courier New, monospace',
};

const handleMount = (editor) => {
  editorRef.value = editor;
};

// Cargar datos
onMounted(async () => {
  try {
    const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/problems/${problemId}`);
    problem.value = data;
    // Asignar código base según lenguaje inicial
    code.value = data.templates[language.value] || '';
  } catch (err) {
    console.error("Error al cargar datos");
  }
});

const handleLanguageChange = () => {
  if (problem.value?.templates) {
    code.value = problem.value.templates[language.value];
  }
};

const runCode = async () => {
  isRunning.value = true;
  response.value = null;
  try {
    const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/executer`, {
      language: language.value,
      code: code.value,
      problemId: problemId
    });
    response.value = data;
  } catch (error) {
    response.value = { error: error.response?.data?.message || "Error de conexión" };
  } finally {
    isRunning.value = false;
  }
};
</script>


<template>
  <div class="h-screen bg-[#f8f9fa] flex flex-col font-sans overflow-hidden">
    <header class="h-12 bg-[#282828] flex items-center justify-between px-4 shrink-0 text-white">
      <AppLogo scheme="bicolor-light"/>
      
      <div class="flex items-center gap-3">
        <select 
          v-model="language" 
          @change="handleLanguageChange"
          class="bg-[#3e3e3e] border-none rounded px-3 py-1 text-xs font-medium text-gray-200 outline-none hover:bg-[#4e4e4e] cursor-pointer"
        >
          <option value="cpp">C++</option>
          <option value="python">Python</option>
          <option value="javascript">JavaScript</option>
          <option value="java">Java</option>
        </select>
        <button 
          @click="runCode" 
          :disabled="isRunning" 
          class="bg-[#2cbb5d] hover:bg-[#34d069] disabled:opacity-50 text-white px-4 py-1 rounded text-xs font-bold transition-all flex items-center gap-2"
        >
          <span v-if="isRunning" class="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
          Ejecutar
        </button>
      </div>
    </header>

    <main class="flex-1 flex overflow-hidden">
      <section class="w-[40%] border-r border-slate-200 bg-white overflow-y-auto p-6 shadow-sm">
        <div v-if="problem">
          <h1 class="text-xl font-bold text-slate-800 mb-2">{{ problem.id }}. {{ problem.title }}</h1>
          <div class="flex gap-2 mb-6">
            <span :class="difficultyClass">{{ problem.difficulty }}</span>
          </div>
          <div class="text-slate-700 prose prose-slate max-w-none" v-html="problem.description"></div>
        </div>
        <div v-else class="animate-pulse space-y-4">
          <div class="h-6 bg-slate-200 rounded w-3/4"></div>
          <div class="h-20 bg-slate-100 rounded"></div>
        </div>
      </section>

      <section class="flex-1 flex flex-col bg-[#1e1e1e]">
        <div class="flex-1 relative">
          <vue-monaco-editor
            v-model:value="code"
            :language="monacoLanguage"
            theme="vs-dark"
            :options="editorOptions"
            @mount="handleMount"
          />
        </div>

        <div class="h-[30%] border-t border-[#333] bg-[#1e1e1e] flex flex-col">
          <div class="px-4 py-2 border-b border-[#333] flex items-center">
            <span class="text-[10px] font-bold uppercase text-gray-500 tracking-wider">Resultado de la consola</span>
          </div>
          
          <div class="flex-1 p-4 overflow-y-auto font-mono text-sm">
            <div v-if="isRunning" class="text-gray-400">Ejecutando código...</div>
            <div v-else-if="response">
              <div v-if="response.error" class="text-red-400 whitespace-pre-wrap">{{ response.error }}</div>
              <div v-else>
                <div class="text-green-500 mb-1">✓ Ejecución exitosa</div>
                <div class="bg-[#2a2a2a] p-3 rounded border border-[#333] text-gray-300">
                  {{ response.output }}
                </div>
              </div>
            </div>
            <div v-else class="text-gray-600">Haz clic en "Ejecutar" para ver el output.</div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>