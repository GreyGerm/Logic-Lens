<template>
    <div class="min-h-screen bg-white">
        <!-- Page Header -->
        <section class="py-20 md:py-32 px-4 md:px-6 lg:px-8 bg-gradient-to-br from-purple-50 to-pink-50">
        <div class="mx-auto max-w-7xl text-center">
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">Theory & Documentation</h1>
            <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive guides and explanations of data structures and algorithms
            </p>
        </div>
        </section>

        <!-- Placeholder Content -->
        <section class="py-20 md:py-32 px-4 md:px-6 lg:px-8">
        <div class="mx-auto max-w-7xl">
            <div class="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-12 md:p-16 text-center border-2 border-dashed border-gray-300">
            <div class="flex justify-center mb-6">
                <div class="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-3xl">
                📚
                </div>
            </div>
            <h2 class="text-3xl font-bold text-gray-900 mb-4">Learning Resources</h2>
            <p class="text-gray-600 mb-8 max-w-xl mx-auto">
                This section contains detailed explanations, visualizations, and documentation for all data structure topics covered in Logic Lens.
            </p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div class="bg-white rounded-lg p-6 shadow-sm text-left">
                <p class="text-2xl mb-2">📖</p>
                <p class="font-semibold text-gray-900">In-Depth Articles</p>
                <p class="text-sm text-gray-600 mt-2">Comprehensive guides explaining concepts with examples</p>
                </div>
                <div class="bg-white rounded-lg p-6 shadow-sm text-left">
                <p class="text-2xl mb-2">🎬</p>
                <p class="font-semibold text-gray-900">Video Tutorials</p>
                <p class="text-sm text-gray-600 mt-2">Visual explanations with step-by-step walkthroughs</p>
                </div>
                <div class="bg-white rounded-lg p-6 shadow-sm text-left">
                <p class="text-2xl mb-2">📊</p>
                <p class="font-semibold text-gray-900">Visualizations</p>
                <p class="text-sm text-gray-600 mt-2">Interactive animations showing how data structures work</p>
                </div>
                <div class="bg-white rounded-lg p-6 shadow-sm text-left">
                <p class="text-2xl mb-2">💡</p>
                <p class="font-semibold text-gray-900">Code Examples</p>
                <p class="text-sm text-gray-600 mt-2">Real implementations in multiple programming languages</p>
                </div>
            </div>
            <router-link
                to="/"
                class="inline-block px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300"
            >
                Back to Home
            </router-link>
            </div>
        </div>
        </section>
    </div>
</template>