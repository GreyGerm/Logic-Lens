<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { VueMonacoEditor } from '@guolao/vue-monaco-editor';
import AppLogo from '@/components/Home/Header/AppLogo.vue';
import axios from 'axios';
import MarkdownIt from 'markdown-it';

const md = new MarkdownIt({ html: true, linkify: true, typographer: true });

// Estados
const problem = ref(null);
const code = ref('');
const language = ref('javascript');
const isRunning = ref(false);
const isSubmitting = ref(false);
const response = ref(null);
const activeTab = ref('description');
const errorMessage = ref(null);
const runtimeError = ref(null); 

const editorOptions = {
  automaticLayout: true,
  fontSize: 14,
  minimap: { enabled: false },
  padding: { top: 16 },
  fontFamily: 'JetBrains Mono, monospace',
  scrollBeyondLastLine: false,
};

const route = useRoute();
const problemId = route.params.id;

// Computed para el markdown del ejercicio
const formattedDescription = computed(() => {
  if (!problem.value?.description) return '';
  const content = problem.value.description
    .replace(/\\n/g, '\n')
    .replace(/Constraints:/g, '### Constraints')
    .replace(/Example (\d+):/g, '### Example $1'); 
  return md.render(content);
});

const monacoLanguage = computed(() => {
  const map = { cpp: 'cpp', python: 'python', javascript: 'javascript', java: 'java' };
  return map[language.value] || 'javascript';
});

const stats = computed(() => {
  if (!parsedResults.value.length) return { passed: 0, total: 0 };
  return {
    passed: parsedResults.value.filter(r => r.passed).length,
    total: parsedResults.value.length
  };
});

const parsedResults = computed(() => {
  const output = response.value?.output || response.value?.output_detalle;
  if (!output) return [];

  if (Array.isArray(output)) return output;

  try {
    let rawOutput = String(output);
    const start = rawOutput.indexOf('[');
    const end = rawOutput.lastIndexOf(']');
    
    if (start !== -1 && end !== -1) {
      return JSON.parse(rawOutput.substring(start, end + 1));
    }
    return [];
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error("Error al parsear:", e);
    return [];
  }
});

// Métodos
const showError = (msg) => {
  errorMessage.value = msg;
  setTimeout(() => { errorMessage.value = null; }, 5000);
};

const loadProblem = async () => {
  try {
    const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/problems/${problemId}`);
    problem.value = data;
    if (data.templates?.[language.value]) {
      code.value = data.templates[language.value].replace(/\\n/g, '\n');
    }
  } catch (err) {
    if (err) showError("Error de conexión al cargar el problema.");
  }
};

const runCode = async () => {
  isRunning.value = true;
  response.value = null;
  runtimeError.value = null;
  activeTab.value = 'test-results';
  try {
    const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/executer`.replace(/([^:]\/)\/+/g, "$1"), {
      language: language.value,
      code: code.value,
      problemId: problemId
    });
    
    // Si el backend devuelve un error de ejecución explícito
    if (data.error) {
      runtimeError.value = data.error;
    } else {
      response.value = data;
    }
  } catch (error) {
    // Si el error viene de la petición (500, 400, etc)
    runtimeError.value = error.response?.data?.error || error.response?.data?.message || "Error fatal en el servidor de ejecución.";
  } finally {
    isRunning.value = false;
  }
};

const submitCode = async () => {
  isSubmitting.value = true;
  response.value = null; 
  runtimeError.value = null; 
  activeTab.value = 'test-results';
  
  try {
    const token = sessionStorage.getItem('user_token') || localStorage.getItem('user_token');
    const url = `${import.meta.env.VITE_API_URL}/problems/${problemId}/submit`;
    
    const { data } = await axios.post(url, 
      { language: language.value, code: code.value }, 
      { headers: { Authorization: `Bearer ${token}` } }
    );

    const mapStatus = {
        'accepted': 'ACEPTADO',
        'wrong answer': 'RESPUESTA INCORRECTA',
        'runtime error': 'ERROR DE EJECUCIÓN',
        'time limit exceeded': 'TIEMPO LÍMITE EXCEDIDO'
    };

   
    response.value = {
        ...data,
        output: data.output || data.output_detalle || "[]", 
        status: mapStatus[data.status] || data.status
    };
  }  catch (error) {
    const status = error.response?.status;
    const backendMessage = error.response?.data?.message || error.response?.data?.error;

    if (status === 401 || status === 403) {
      showError("Sesión inválida o expirada.");
    } else {
      // si es un error de código (runtime), se muestra en la consola integrada
      runtimeError.value = backendMessage || "Error al procesar el envío.";
    }
  } finally {
    isSubmitting.value = false;
  }
};

onMounted(loadProblem);
watch(language, (newLang) => {
  if (problem.value?.templates?.[newLang]) {
    code.value = problem.value.templates[newLang].replace(/\\n/g, '\n');
  }
});
</script>

<template>
  <div class="h-screen bg-[#f8f9fa] flex flex-col font-sans overflow-hidden text-slate-700">
    <Transition name="slide-fade">
      <div v-if="errorMessage" class="fixed top-6 right-6 z-50 w-80 bg-white border-l-4 border-rose-500 shadow-2xl p-4 rounded-lg flex items-start gap-3">
        <div class="bg-rose-100 p-2 rounded-full text-rose-600 shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" /></svg>
        </div>
        <div class="flex-1">
          <h4 class="text-xs font-black text-slate-900 uppercase">Error de Sistema</h4>
          <p class="text-[11px] text-slate-500 mt-1">{{ errorMessage }}</p>
        </div>
      </div>
    </Transition>

    <header class="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 z-10">
      <div class="flex items-center gap-8">
        <AppLogo scheme="bicolor-dark" class="h-6"/>
        <nav class="flex gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          <router-link to="/problems-set" class="hover:text-blue-600 transition-colors">Desafios</router-link>
          <span>/</span>
          <span class="text-slate-900">{{ problem?.title || '...' }}</span>
        </nav>
      </div>
      
      <div class="flex items-center gap-4">
        <select v-model="language" class="bg-slate-100 border-none rounded-md px-4 py-1.5 text-xs font-bold text-slate-600 outline-none hover:bg-slate-200 transition-all">
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="cpp">C++</option>
          <option value="java">Java</option>
        </select>
        
        <div class="flex gap-2 border-l border-slate-200 pl-4">
          <button @click="runCode" :disabled="isRunning" class="text-slate-500 hover:bg-slate-100 px-4 py-1.5 rounded-md text-xs font-bold transition-all">
            {{ isRunning ? 'Ejecutando...' : 'Probar' }}
          </button>
          <button @click="submitCode" :disabled="isSubmitting" class="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200 px-6 py-1.5 rounded-md text-xs font-bold transition-all">
            {{ isSubmitting ? 'Enviando...' : 'Enviar Solución' }}
          </button>
        </div>
      </div>
    </header>

    <main class="flex-1 flex overflow-hidden p-4 gap-4">
      <section class="w-[45%] flex flex-col bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div class="flex bg-slate-50 p-1 gap-1 border-b border-slate-200">
          <button @click="activeTab = 'description'" :class="activeTab === 'description' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400'" class="flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all">Problema</button>
          <button @click="activeTab = 'test-results'" :class="activeTab === 'test-results' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400'" class="flex-1 py-2 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all">Resultados</button>
        </div>

        <div class="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div v-if="activeTab === 'description'" class="animate-in fade-in duration-500">
            <div v-if="problem">
              <div class="flex items-center justify-between mb-8">
                <h1 class="text-2xl font-black text-slate-900 tracking-tight">{{ problem.title }}</h1>
                <span class="px-2.5 py-1 rounded-md text-[9px] font-black uppercase tracking-tighter" 
                      :class="problem.difficulty === 'facil' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'">
                  {{ problem.difficulty }}
                </span>
              </div>
              <article class="prose prose-slate prose-sm max-w-none" v-html="formattedDescription"></article>
            </div>
          </div>

          <div v-else-if="activeTab === 'test-results'" class="h-full">
            <div v-if="isRunning || isSubmitting" class="flex flex-col items-center justify-center h-full">
              <div class="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p class="text-[10px] font-bold uppercase tracking-widest text-slate-400">Analizando solución...</p>
            </div>

            <div v-else-if="runtimeError" class="animate-in slide-in-from-bottom-4 duration-300">
              <div class="bg-rose-50 border border-rose-100 rounded-xl overflow-hidden">
                <div class="bg-rose-100 px-4 py-2 flex items-center gap-2 text-rose-700">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <span class="text-[10px] font-black uppercase tracking-widest">Runtime Error</span>
                </div>
                <div class="p-4">
                  <pre class="text-[11px] font-mono text-rose-600 whitespace-pre-wrap leading-relaxed">{{ runtimeError }}</pre>
                </div>
              </div>
              <p class="text-[10px] text-slate-400 mt-4 italic text-center">Revisa la sintaxis y los tipos de datos en tu código.</p>
            </div>

            <div v-else-if="response" class="space-y-6">
              <div class="flex justify-between items-center p-5 bg-slate-900 rounded-2xl text-white shadow-xl border-b-4"
                :class="{
                  'border-emerald-500': response.status === 'ACEPTADO',
                  'border-rose-500': ['ERROR DE EJECUCIÓN', 'RESPUESTA INCORRECTA'].includes(response.status),
                  'border-amber-500': response.status === 'TIEMPO LÍMITE EXCEDIDO'
                }">
                <div>
                  <p class="text-[9px] font-bold uppercase text-slate-400 mb-1 tracking-widest">Resultado Final</p>
                  <h3 class="text-lg font-black tracking-tight uppercase">
                    {{ response.status }}
                  </h3>
                </div>
                
                <div class="flex gap-4 items-center">
                  <div class="text-right border-l border-slate-700 pl-4">
                      <p class="text-[8px] text-slate-500 uppercase font-black tracking-widest">Test Cases</p>
                      <p class="text-2xl font-black">{{ stats.passed }}<span class="text-slate-500">/{{ stats.total }}</span></p>
                  </div>
                </div>
              </div>

              <div class="space-y-3">
                <div v-for="(res, idx) in parsedResults" :key="idx" 
                    class="group border border-slate-100 rounded-xl p-4 bg-white hover:border-blue-200 hover:shadow-md transition-all">
                  
                  <div class="flex items-center justify-between mb-3">
                    <div class="flex items-center gap-2">
                      <div class="w-2 h-2 rounded-full shadow-sm" :class="res.passed ? 'bg-emerald-500' : 'bg-rose-500'"></div>
                      <span class="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Caso {{ Number(idx) + 1 }}</span>
                    </div>
                    <span :class="res.passed ? 'text-emerald-600' : 'text-rose-600'" class="text-[9px] font-black uppercase tracking-widest">
                      {{ res.passed ? 'Pasado' : 'Fallado' }}
                    </span>
                  </div>

                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <p class="text-[8px] font-bold text-slate-400 uppercase mb-1 ml-1">Esperado</p>
                      <code class="text-[11px] block p-2.5 bg-slate-50 rounded-lg text-slate-600 font-mono border border-slate-100">
                        {{ res.expected }}
                      </code>
                    </div>
                    <div>
                      <p class="text-[8px] font-bold text-slate-400 uppercase mb-1 ml-1">Obtenido</p>
                      <code class="text-[11px] block p-2.5 rounded-lg font-mono border" 
                            :class="res.passed ? 'bg-emerald-50/50 text-emerald-700 border-emerald-100' : 'bg-rose-50/50 text-rose-700 border-rose-100'">
                        {{ res.actual }}
                      </code>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div v-else class="flex flex-col items-center justify-center h-full opacity-30 grayscale">
              <img src="https://cdn-icons-png.flaticon.com/512/7486/7486744.png" class="w-16 mb-4" />
              <p class="text-[10px] font-bold uppercase tracking-widest">Esperando ejecución</p>
            </div>
          </div>
        </div>
      </section>

      <section class="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        <div class="h-11 bg-slate-50 border-b border-slate-200 flex items-center px-6 justify-between">
          <div class="flex items-center gap-2">
            <div class="flex gap-1.5">
              <div class="w-2.5 h-2.5 rounded-full bg-rose-400"></div>
              <div class="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
              <div class="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
            </div>
            <span class="text-[10px] font-bold uppercase tracking-tighter text-slate-400 ml-4">Solución Personalizada</span>
          </div>
        </div>
        <div class="flex-1 relative">
          <vue-monaco-editor v-model:value="code" :language="monacoLanguage" theme="vs-light" :options="editorOptions" />
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
/* estilo del Markdown */
:deep(.prose h3) {
  font-weight: 800;
  color: #1e293b;
  margin-top: 2rem;
  margin-bottom: 0.75rem;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 0.5rem;
}

:deep(.prose p) {
  color: #475569;
  line-height: 1.7;
  margin-bottom: 1.25rem;
  font-size: 0.9rem;
}

:deep(.prose code) {
  background-color: #f1f5f9;
  padding: 0.2rem 0.4rem;
  border-radius: 6px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85em;
  color: #3b82f6;
  font-weight: 600;
}

:deep(.prose pre) {
  background-color: #0f172a;
  border-radius: 12px;
  padding: 1rem;
  margin: 1rem 0;
}

/* Scrollbar */
.custom-scrollbar::-webkit-scrollbar { width: 4px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }

/* Animaciones */
.slide-fade-enter-active { transition: all 0.3s ease-out; }
.slide-fade-leave-active { transition: all 0.4s cubic-bezier(1, 0.5, 0.8, 1); }
.slide-fade-enter-from, .slide-fade-leave-to { transform: translateY(-20px); opacity: 0; }
</style>