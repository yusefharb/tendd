import { Chatbot } from './components/Chatbot'

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white p-8 rounded-2xl shadow-sm">
        <h1 className="text-3xl font-bold mb-4">Tradesperson Website</h1>
        <p className="text-gray-600 mb-6">
          Welcome to our plumbing services. We handle everything from leaky faucets to full bathroom installations.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Emergency Repairs</h3>
            <p className="text-sm text-gray-500">Available 24/7 for urgent plumbing issues.</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Installations</h3>
            <p className="text-sm text-gray-500">Professional installation of toilets, sinks, and showers.</p>
          </div>
        </div>
      </div>
      <Chatbot />
    </div>
  )
}

export default App
