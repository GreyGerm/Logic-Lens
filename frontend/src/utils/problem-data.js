import { ref, computed, onMounted } from 'vue';
import axios from 'axios';

export function useProblemData() {
  const problems = ref([]);
  const searchQuery = ref('');

  const fetchProblems = async () => {
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/problems`);
      problems.value = data;
    } catch (err) {
      // Esto te dirá el mensaje exacto que mandamos en el res.status(500)
      console.error("Detalle del error:", err.response?.data || err.message);
    }
  };

  const filteredProblems = computed(() => {
    if (!searchQuery.value) return problems.value;
    const query = searchQuery.value.toLowerCase();
    return problems.value.filter(p => 
      p.title.toLowerCase().includes(query) || 
      p.tags.some(t => t.toLowerCase().includes(query))
    );
  });

  // Conteos para las burbujas superiores
  const easyCount = computed(() => problems.value.filter(p => p.difficulty?.toLowerCase() === 'fácil' || p.difficulty?.toLowerCase() === 'easy').length);
  const mediumCount = computed(() => problems.value.filter(p => p.difficulty?.toLowerCase() === 'medio' || p.difficulty?.toLowerCase() === 'medium').length);
  const hardCount = computed(() => problems.value.filter(p => p.difficulty?.toLowerCase() === 'difícil' || p.difficulty?.toLowerCase() === 'hard').length);

  onMounted(fetchProblems);

  return { 
    problems, 
    searchQuery, 
    filteredProblems, 
    easyCount, 
    mediumCount, 
    hardCount 
  };
}