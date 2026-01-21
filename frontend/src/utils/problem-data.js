import { ref, computed } from 'vue'

// La definición del tipo de la interfaz se elimina en JavaScript puro.
// Solo se mantiene el array de datos.

const problems = [
  {
    title: 'Two Sum',
    category: 'Arrays',
    difficulty: 'Easy',
    tags: ['Array', 'Hash Map', 'Math'],
    acceptance: 48,
  },
  {
    title: 'Reverse Linked List',
    category: 'Linked Lists',
    difficulty: 'Easy',
    tags: ['Linked List', 'Recursion'],
    acceptance: 65,
  },
  {
    title: 'Binary Tree Level Order Traversal',
    category: 'Trees',
    difficulty: 'Medium',
    tags: ['Tree', 'BFS', 'Queue'],
    acceptance: 60,
  },
  {
    title: 'Word Ladder',
    category: 'Graphs',
    difficulty: 'Hard',
    tags: ['Graph', 'BFS', 'String'],
    acceptance: 35,
  },
  {
    title: 'Longest Substring Without Repeating Characters',
    category: 'Strings',
    difficulty: 'Medium',
    tags: ['String', 'Sliding Window', 'Hash Map'],
    acceptance: 34,
  },
]

/**
 * Composable que proporciona la lista de problemas y la lógica de filtrado/cálculo.
 * Se coloca en src/utils/problem-data.js
 */
export function useProblemData() {
    
    const searchQuery = ref('')
    const searchLower = computed(() => searchQuery.value.toLowerCase())

    const filteredProblems = computed(() => {
        if (!searchLower.value.trim()) {
            return problems
        }
        return problems.filter(
            (p) =>
                p.title.toLowerCase().includes(searchLower.value) ||
                p.category.toLowerCase().includes(searchLower.value) ||
                p.tags.some((tag) => tag.toLowerCase().includes(searchLower.value)),
        )
    })

    const easyCount = computed(() => problems.filter((p) => p.difficulty === 'Easy').length)
    const mediumCount = computed(() => problems.filter((p) => p.difficulty === 'Medium').length)
    const hardCount = computed(() => problems.filter((p) => p.difficulty === 'Hard').length)
    const totalSubmissions = computed(() => problems.reduce((acc, p) => acc + p.acceptance, 0))

    return {
        searchQuery,
        problems,
        filteredProblems,
        easyCount,
        mediumCount,
        hardCount,
        totalSubmissions,
    }
}