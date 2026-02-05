import { ref, computed, onMounted } from 'vue';
import axios from 'axios';

export function useProblemData(){
  const problems = ref([]);
  const searchQuery = ref('');
  const error = ref(null)

  const fetchProblems = async()=>{
    try{
      const {data} = await axios.get(`${import.meta.env.VITE_API_URL}/problems`)
      problems.value = data;
    } catch (err){
      error.value = "Detalle del error: "+ err.message;
    }
  }

  const filteredProblems = computed(()=>{
    if(!problems.value) return [];
    if(!searchQuery.value) return problems.value;

    const query = searchQuery.value.toLowerCase();
    return problems.value.filter(p=>
      p.title?.toLowerCase().includes(query) ||
      p.tags?.some(t=>t.toLowerCase().includes(query))
    );
  });
  
  const countByDiff = (diffs) => {
    return filteredProblems.value.filter(p=>
      diffs.includes(p.difficulty?.toLowerCase())
    ).length;
  }

  const easyCount = computed(() => countByDiff(['fácil','easy','facil']));
  const mediumCount = computed(() => countByDiff(['medio','medium']));
  const hardCount = computed(() => countByDiff(['difícil','hard','dificil']));

  onMounted(fetchProblems);

  return{
    problems, error, searchQuery, filteredProblems,
    easyCount, mediumCount,hardCount
  };
}

