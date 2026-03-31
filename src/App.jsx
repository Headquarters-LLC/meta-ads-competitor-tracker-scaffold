import Header from './components/Header'
import CompetitorSelector from './components/CompetitorSelector'
import AdGallery from './components/AdGallery'
import ErrorBoundary from './components/ErrorBoundary'

export default function App() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-4">
          <CompetitorSelector />
          <AdGallery />
        </main>
      </div>
    </ErrorBoundary>
  )
}
