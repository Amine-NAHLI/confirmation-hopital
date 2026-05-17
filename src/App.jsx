function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-indigo-600 mb-4">
          Hello Tailwind v4!
        </h1>
        <p className="text-gray-600 mb-6">
          Votre projet React + Vite + Tailwind CSS est prêt à être utilisé.
        </p>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200">
          Commencer
        </button>
      </div>
    </div>
  )
}

export default App
