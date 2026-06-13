import React, { useState, useEffect, useCallback } from 'react'
import SearchBar from './SearchBar'
import './styles/fetchNouvelle.css'
import Footer from './Footer'
import Header from './Header'

function FetchNouvelle() {
    const [news, setNews] = useState([])
    const [loading, setLoading] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const apiKey = import.meta.env.VITE_API_KEY

    // Fonksyon pou chache nouvelles selon query
    const fetchNews = useCallback(async () => {
        setLoading(true)
        try {
            let url
            if (searchQuery.trim() === '') {
                // Default: top headlines US
                url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`
            } else {
                // Search by keyword
                url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(searchQuery)}&apiKey=${apiKey}`
            }
            const response = await fetch(url)
            const data = await response.json()
            if (data.status === 'ok') {
                setNews(data.articles)
            } else {
                console.error('API error:', data.message)
                setNews([])
            }
        } catch (error) {
            console.error('Error fetching news:', error)
            setNews([])
        } finally {
            setLoading(false)
        }
    }, [searchQuery, apiKey])

    // Lè itilizatè a klike sou bouton oswa peze Enter
    const handleSearch = () => {
        fetchNews()
    }
    useEffect(() => {
        fetchNews()

    }, [])

    return (
        <>
        <div className="header">
          <Header />
        </div>
            <div className="search-container">

                <SearchBar
                    className="search-bar"
                    query={searchQuery}
                    onQueryChange={setSearchQuery}
                    onSearch={handleSearch}
                />
            </div>


           <div className='cards'>
  {loading && <p className='loading-text'>Chargement...</p>}
  
  {!loading && news.length === 0 && (
    <p className='no-results'>Pa gen nouvelles ki koresponn ak rechèch ou a.</p>
  )}

  <div className='card-grid'>
    {!loading && news.map((article, index) => (
      <div key={index} className='news-card'>
        {article.urlToImage && (
          <img 
            src={article.urlToImage} 
            alt={article.title} 
            className='news-image'
            onError={(e) => e.target.style.display = 'none'} 
          />
        )}
        <div className='news-content'>
          <h2 className='news-title'>
            <a href={article.url} target='_blank' rel='noopener noreferrer'>
              {article.title}
            </a>
          </h2>
          <p className='news-description'>
            {article.description || "Aucune description disponible."}
          </p>
          <a 
            href={article.url} 
            target='_blank' 
            rel='noopener noreferrer' 
            className='read-more'
          >
            Lire la suite →
          </a>
        </div>
      </div>
    ))}
  </div>
</div>
<Footer />
        </>
    )
}

export default FetchNouvelle