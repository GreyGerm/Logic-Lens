<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { VueMonacoEditor } from '@guolao/vue-monaco-editor';
import { Splitpanes, Pane } from 'splitpanes';
import 'splitpanes/dist/splitpanes.css';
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

const route = useRoute();
const problemId = route.params.id;

const editorOptions = {
  automaticLayout: true,
  fontSize: 16,
  minimap: { enabled: false },
  padding: { top: 16 },
  fontFamily: 'JetBrains Mono, monospace',
  scrollBeyondLastLine: false,
  wordWrap: 'on',
  wrappingStrategy: 'advanced',
  wrappingIndent: 'indent',
};

/**
 *
 */

const parseRawOutput = (data) => {
  const raw = data.output || data.stdout || data;
  if (Array.isArray(raw)) return raw;
  if (typeof raw !== 'string') return [];

  const start = raw.indexOf('[');
  const end = raw.lastIndexOf(']');
  if (start === -1 || end === -1) return [];

  try {
    return JSON.parse(raw.substring(start, end + 1));
  } catch {
    return [];
  }
};

// Computed para el markdown del ejercicio
const parsedResults = computed(() => response.value?.output || []);

const stats = computed(() => {
  const res = parsedResults.value;
  return { passed: res.filter(r => r.passed).length, total: res.length };
});

const formattedDescription = computed(() => {
  if (!problem.value?.description) return '';
  const cleanMd = problem.value.description.replace(/\\n/g, '\n').replace(/^# .*\n?/, '');
  return md.render(cleanMd);
});
const monacoLanguage = computed(() =>
  ({ cpp: 'cpp', python: 'python', javascript: 'javascript', java: 'java' }[language.value] || 'javascript')
);

const onResize=()=>{
  window.dispatchEvent(new Event('resize'));
};


// Métodos
const showError = (msg) => {
  errorMessage.value = msg;
  setTimeout(() => { errorMessage.value = null; }, 5000);
};

const loadProblem = async () => {
  try {
    const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/problems/${problemId}`);

    if (typeof data.templates === 'string') {
        try { data.templates = JSON.parse(data.templates); } catch { data.templates = {}; }
    };

    problem.value = data;

    if (data.templates && data.templates[language.value]) {
      code.value = data.templates[language.value].replace(/\\n/g, '\n');
    }

    document.title = `${data.title} - Logic Lens`;

  } catch (err) {
    showError("No se pudo cargar la información del desafío: " + err);
  }
};

const runCode = async () => {
  isRunning.value = true;
  response.value = null;
  runtimeError.value = null;
  activeTab.value = 'test-results';

  try {
    const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/executer`, {
      language: language.value,
      code: code.value,
      problemId
    });

    const results = parseRawOutput(data);

    if (!results.length && (data.error || data.stderr)) {
      runtimeError.value = data.error || data.stderr;
      return;
    }

    response.value = {
      status: results.every(r => r.passed) ? 'ACEPTADO' : 'RESPUESTA INCORRECTA',
      output: results
    };
  } catch (err) {
    runtimeError.value = err.response?.data?.error || "Error de conexión con el servidor.";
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

    // Si ni siquiera hay token localmente, cortamos de una vez
    if (!token) {
      runtimeError.value = "Debes iniciar sesión para enviar soluciones.";
      showError("Sesión no encontrada.");
      return;
    }

    const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/problems/${problemId}/submit`,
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
      output: parseRawOutput(data.output || data.output_detalle),
      status: mapStatus[data.status] || data.status
    };
  } catch (err) {
    const status = err.response?.status;

    if ([401, 403].includes(status)) {
      runtimeError.value = "Tu sesión ha expirado. Por favor, inicia sesión de nuevo.";
      showError("Sesión inválida.");
    } else {
      runtimeError.value = err.response?.data?.message || err.response?.data?.error || "Error al procesar el envío.";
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
  <div class="h-screen bg-[#f1f3f5] flex flex-col font-sans overflow-hidden text-slate-700">
    <Transition name="slide-fade">
      <div v-if="errorMessage" class="fixed top-20 right-6 z-50 w-80 bg-white border-l-4 border-rose-500 shadow-2xl p-4 rounded-lg flex items-start gap-3">
        <div class="bg-rose-100 p-2 rounded-full text-rose-600 shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" /></svg>
        </div>
        <div class="flex-1">
          <h4 class="text-xs font-black text-slate-900 uppercase">Error de Sistema</h4>
          <p class="text-sm text-slate-500 mt-1">{{ errorMessage }}</p>
        </div>
      </div>
    </Transition>

    <header class="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 z-10">
      <div class="flex items-center gap-6">
        <AppLogo scheme="bicolor-dark" class="h-6"/>

        <div class="h-6 w-px bg-slate-200 mx-2"></div>

        <nav class="flex items-center gap-2 text-sm font-medium">
          <router-link to="/problems-set" class="text-slate-400 hover:text-slate-600 transition-colors flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7" />
            </svg>
            Desafios
          </router-link>

          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>

          <span v-if="problem" class="text-slate-900 font-bold tracking-tight">
            {{ problem.title }}
          </span>
          <span v-else class="w-32 h-4 bg-slate-200 animate-pulse rounded"></span>
        </nav>
      </div>

      <div class="flex items-center gap-4">
        <select v-model="language" class="bg-slate-100 border-none rounded-md px-4 py-1.5 text-xs font-bold text-slate-600 outline-none hover:bg-slate-200 transition-all cursor-pointer">
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="cpp">C++</option>
          <option value="java">Java</option>
        </select>

        <div class="flex gap-2 border-l border-slate-200 pl-4">
          <button @click="runCode" :disabled="isRunning" class="text-slate-500 hover:bg-slate-100 px-4 py-1.5 rounded-md text-xs font-bold transition-all disabled:opacity-50">
            {{ isRunning ? 'Ejecutando...' : 'Probar' }}
          </button>
          <button @click="submitCode" :disabled="isSubmitting" class="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200 px-6 py-1.5 rounded-md text-xs font-bold transition-all disabled:opacity-50">
            {{ isSubmitting ? 'Enviando...' : 'Enviar Solución' }}
          </button>
        </div>
      </div>
    </header>

    <main class="flex-1 overflow-hidden p-3">
      <splitpanes class="no-default-style" @resize="onResize">
        <pane size="40" min-size="20">
          <section class="h-full flex flex-col bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="flex bg-slate-50 p-1 border-b border-slate-200">
              <button @click="activeTab = 'description'" :class="activeTab === 'description' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400'" class="flex-1 py-2 text-xs font-bold uppercase tracking-widest rounded-lg transition-all">Problema</button>
              <button @click="activeTab = 'test-results'" :class="activeTab === 'test-results' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-400'" class="flex-1 py-2 text-xs font-bold uppercase tracking-widest rounded-lg transition-all">Resultados</button>
            </div>

            <div class="flex-1 overflow-y-auto p-6 custom-scrollbar">
              <div v-if="activeTab === 'description'" class="animate-in fade-in duration-500">
                <div v-if="problem">
                  <div class="flex items-center justify-between mb-6">
                    <h1 class="text-xl font-black text-slate-900 tracking-tight">{{ problem.title }}</h1>
                    <span class="px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider" :class="{
                            'bg-emerald-100 text-emerald-600': problem.difficulty === 'facil',
                            'bg-amber-100 text-amber-600': problem.difficulty === 'medio',
                            'bg-rose-100 text-rose-600': problem.difficulty === 'dificil'
                          }">
                      {{ problem.difficulty }}
                    </span>
                  </div>
                  <article class="prose prose-slate prose-sm max-w-none prose-modern" v-html="formattedDescription"></article>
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
                      <span class="text-[10px] font-black uppercase tracking-widest">Error de Ejecución</span>
                    </div>
                    <div class="p-4">
                      <pre class="text-xs font-mono text-rose-600 whitespace-pre-wrap leading-relaxed">{{ runtimeError }}</pre>
                    </div>
                  </div>
                </div>

                <div v-else-if="response" class="space-y-4">
                  <div class="flex justify-between items-center p-4 bg-slate-900 rounded-xl text-white shadow-lg border-b-4"
                    :class="{
                      'border-emerald-500': response.status === 'ACEPTADO',
                      'border-rose-500': ['ERROR DE EJECUCIÓN', 'RESPUESTA INCORRECTA'].includes(response.status),
                      'border-amber-500': response.status === 'TIEMPO LÍMITE EXCEDIDO'
                    }">
                    <div>
                      <p class="text-[10px] font-bold uppercase text-slate-400 mb-1 tracking-widest">Status</p>
                      <h3 class="text-md font-black tracking-tight uppercase">{{ response.status }}</h3>
                    </div>
                    <div class="text-right border-l border-slate-700 pl-4">
                        <p class="text-[8px] text-slate-500 uppercase font-black tracking-widest">Test Cases</p>
                        <p class="text-xl font-black">{{ stats.passed }}<span class="text-slate-500">/{{ stats.total }}</span></p>
                    </div>
                  </div>

                  <div v-for="(res, idx) in parsedResults" :key="idx" class="border border-slate-100 rounded-xl p-3 bg-slate-50 hover:bg-white hover:shadow-md transition-all">
                    <div class="flex items-center justify-between mb-2">
                      <span class="text-[10px] font-black text-slate-400 uppercase">Caso {{ Number(idx) + 1 }}</span>
                      <span :class="res.passed ? 'text-emerald-600' : 'text-rose-600'" class="text-[10px] font-black uppercase">
                        {{ res.passed ? 'Pasado' : 'Fallado' }}
                      </span>
                    </div>

                    <div class="grid grid-cols-2 gap-2">
                      <div>
                        <p class="text-[9px] font-bold text-slate-400 uppercase mb-1 ml-1">Esperado</p>
                        <code class="block text-[11px] p-2 bg-white rounded border border-slate-100 text-slate-500 truncate font-mono">
                          {{ res.expected }}
                        </code>
                      </div>

                      <div>
                        <p class="text-[9px] font-bold text-slate-400 uppercase mb-1 ml-1">Resultado</p>
                        <code class="block text-[11px] p-2 rounded border truncate font-mono"
                              :class="res.passed ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-rose-50 text-rose-700 border-rose-100'">
                          {{ res.actual }}
                        </code>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </pane>

        <pane size="60" min-size="20" class="flex flex-col">
          <section class="h-full bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div class="h-10 bg-slate-50 border-b border-slate-200 flex items-center px-4">
              <span class="text-[10px] font-bold uppercase tracking-tighter text-slate-400">Editor de Código</span>
            </div>
            <div class="flex-1 relative">
              <vue-monaco-editor v-model:value="code" :language="monacoLanguage" theme="vs-light" :options="editorOptions" />
            </div>
          </section>
        </pane>
      </splitpanes>
    </main>
  </div>
</template>

<style scoped>
/* layout & splitter (Splitpanes) */
:deep(.splitpanes__splitter) {
  background-color: transparent !important;
  width: 10px !important;
  position: relative;
  z-index: 10;
  border: none !important;
}

:deep(.splitpanes__splitter:hover::after) {
  content: '';
  position: absolute;
  left: 50%;
  height: 100%;
  width: 2px;
  background-color: #3b82f6;
  opacity: 0.3;
  transform: translateX(-50%);
}

:deep(.splitpanes__splitter:before) {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 2px;
  height: 30px;
  background-color: #cbd5e1;
  border-radius: 4px;
}

/* markdown  */
.prose-modern {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #334155;
}

/* Espaciado general entre elementos */
:deep(.prose-modern > *) {
  margin-bottom: 1.25rem;
}

:deep(.prose-modern h1) {
  font-size: 1.5rem;
  font-weight: 800;
  color: #0f172a;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 0.5rem;
}

:deep(.prose-modern h3) {
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  color: #1e293b;
  margin-top: 2rem;
  letter-spacing: 0.05em;
}

/* Variables y código */
:deep(.prose-modern code:not(pre code)) {
  background-color: #f1f5f9;
  color: #ef4444; /* Rojo característico */
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.9em;
}

/* Bloques de Ejemplo y Código */
:deep(.prose-modern pre) {
  background-color: #f8fafc !important;
  border: 1px solid #e2e8f0;
  border-left: 4px solid #cbd5e1;
  padding: 1rem !important;
  border-radius: 8px;
  color: #334155;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  overflow-x: auto;
}

/* Listas de Restricciones */
:deep(.prose-modern ul) {
  padding-left: 1.25rem;
  list-style-type: none;
}

:deep(.prose-modern li) {
  position: relative;
  padding-left: 1.25rem;
  margin-bottom: 0.5rem;
}

:deep(.prose-modern li::before) {
  content: "•";
  position: absolute;
  left: 0;
  color: #94a3b8;
  font-weight: bold;
}

/* utils y animaciones */
.custom-scrollbar::-webkit-scrollbar { width: 4px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }

.slide-fade-enter-active { transition: all 0.3s ease-out; }
.slide-fade-leave-active { transition: all 0.4s cubic-bezier(1, 0.5, 0.8, 1); }
.slide-fade-enter-from, .slide-fade-leave-to { transform: translateY(-20px); opacity: 0; }

.animate-in { animation-fill-mode: forwards; }

nav a { display: flex; align-items: center; gap: 0.5rem; }
</style>
