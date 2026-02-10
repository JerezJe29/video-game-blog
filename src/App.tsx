import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ArticleGrid from './components/ArticleGrid';
import NewsletterTerminal from './components/NewsletterTerminal';
import ReviewSystem from './components/ReviewSystem';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-zinc-950 grid-background">
      <Navbar />
      <main>
        <Hero />
        <ArticleGrid />
        <NewsletterTerminal />
        <ReviewSystem />
      </main>
      <Footer />
    </div>
  );
}

export default App;
