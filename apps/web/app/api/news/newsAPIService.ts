// Mock News API Service
export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  url: string;
  urlToImage: string;
  publishedAt: string;
  source: {
    id: string;
    name: string;
  };
  author?: string;
  content?: string;
}

export interface NewsResponse {
  status: string;
  totalResults: number;
  articles: NewsArticle[];
}

class NewsAPIService {
  private apiKey: string;
  private baseUrl: string = 'https://newsapi.org/v2';

  constructor() {
    this.apiKey = process.env.NEXT_PUBLIC_NEWS_API_KEY || 'your-news-api-key';
  }

  async getRealEstateNews(page: number = 1, pageSize: number = 10): Promise<NewsResponse> {
    try {
      // Mock data for development
      const mockArticles: NewsArticle[] = [
        {
          id: '1',
          title: 'Real Estate Market Shows Strong Growth in Q4 2024',
          description: 'The real estate market continues to show robust growth with increasing demand for sustainable homes and smart technology integration.',
          url: 'https://example.com/news/1',
          urlToImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
          publishedAt: new Date().toISOString(),
          source: {
            id: 'realtor-magazine',
            name: 'Realtor Magazine'
          },
          author: 'John Smith',
          content: 'The real estate market has shown remarkable resilience and growth in the fourth quarter of 2024...'
        },
        {
          id: '2',
          title: 'First-Time Home Buyers Guide: Everything You Need to Know',
          description: 'Complete guide for first-time home buyers covering everything from pre-approval to closing day.',
          url: 'https://example.com/news/2',
          urlToImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
          publishedAt: new Date(Date.now() - 86400000).toISOString(),
          source: {
            id: 'home-buying-guide',
            name: 'Home Buying Guide'
          },
          author: 'Sarah Johnson',
          content: 'Buying your first home can be overwhelming, but with the right guidance, it can be an exciting journey...'
        },
        {
          id: '3',
          title: 'Sustainable Housing Trends: The Future of Real Estate',
          description: 'Explore the latest trends in sustainable housing and how they\'re shaping the future of real estate.',
          url: 'https://example.com/news/3',
          urlToImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
          publishedAt: new Date(Date.now() - 172800000).toISOString(),
          source: {
            id: 'green-homes',
            name: 'Green Homes Magazine'
          },
          author: 'Mike Chen',
          content: 'Sustainability is no longer just a buzzword in real estate; it\'s becoming a fundamental requirement...'
        },
        {
          id: '4',
          title: 'Investment Properties: Best Markets for 2024',
          description: 'Discover the top real estate markets for investment properties in 2024 based on growth potential and rental yields.',
          url: 'https://example.com/news/4',
          urlToImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
          publishedAt: new Date(Date.now() - 259200000).toISOString(),
          source: {
            id: 'investment-weekly',
            name: 'Investment Weekly'
          },
          author: 'Lisa Rodriguez',
          content: 'Real estate investment continues to be a popular choice for building long-term wealth...'
        },
        {
          id: '5',
          title: 'Technology Revolutionizing Real Estate Transactions',
          description: 'How AI, VR, and blockchain are transforming the way we buy, sell, and manage real estate.',
          url: 'https://example.com/news/5',
          urlToImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
          publishedAt: new Date(Date.now() - 345600000).toISOString(),
          source: {
            id: 'proptech-news',
            name: 'PropTech News'
          },
          author: 'David Kim',
          content: 'The real estate industry is experiencing a technological revolution that\'s changing everything...'
        }
      ];

      // Simulate API response
      const startIndex = (page - 1) * pageSize;
      const endIndex = startIndex + pageSize;
      const paginatedArticles = mockArticles.slice(startIndex, endIndex);

      return {
        status: 'ok',
        totalResults: mockArticles.length,
        articles: paginatedArticles
      };

      // Uncomment below for real API integration
      /*
      const response = await fetch(
        `${this.baseUrl}/everything?q=real+estate&language=en&sortBy=publishedAt&page=${page}&pageSize=${pageSize}&apiKey=${this.apiKey}`
      );

      if (!response.ok) {
        throw new Error(`News API error: ${response.status}`);
      }

      return await response.json();
      */
    } catch (error) {
      console.error('Error fetching news:', error);
      throw new Error('Failed to fetch real estate news');
    }
  }

  async getTopHeadlines(category: string = 'business', country: string = 'us'): Promise<NewsResponse> {
    try {
      // Mock data for development
      const mockArticles: NewsArticle[] = [
        {
          id: 'headline-1',
          title: 'Real Estate Market Update: Latest Trends and Insights',
          description: 'Stay updated with the latest trends and insights in the real estate market.',
          url: 'https://example.com/headlines/1',
          urlToImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
          publishedAt: new Date().toISOString(),
          source: {
            id: 'market-update',
            name: 'Market Update'
          },
          author: 'Real Estate Team'
        }
      ];

      return {
        status: 'ok',
        totalResults: mockArticles.length,
        articles: mockArticles
      };

      // Uncomment below for real API integration
      /*
      const response = await fetch(
        `${this.baseUrl}/top-headlines?category=${category}&country=${country}&apiKey=${this.apiKey}`
      );

      if (!response.ok) {
        throw new Error(`News API error: ${response.status}`);
      }

      return await response.json();
      */
    } catch (error) {
      console.error('Error fetching headlines:', error);
      throw new Error('Failed to fetch top headlines');
    }
  }

  async searchNews(query: string, page: number = 1, pageSize: number = 10): Promise<NewsResponse> {
    try {
      // Mock search results
      const mockArticles: NewsArticle[] = [
        {
          id: `search-${query}-1`,
          title: `Search Results for "${query}"`,
          description: `Find the latest news and information about ${query} in real estate.`,
          url: `https://example.com/search/${query}`,
          urlToImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
          publishedAt: new Date().toISOString(),
          source: {
            id: 'search-results',
            name: 'Search Results'
          },
          author: 'Search Team'
        }
      ];

      return {
        status: 'ok',
        totalResults: mockArticles.length,
        articles: mockArticles
      };

      // Uncomment below for real API integration
      /*
      const response = await fetch(
        `${this.baseUrl}/everything?q=${encodeURIComponent(query)}&language=en&sortBy=relevancy&page=${page}&pageSize=${pageSize}&apiKey=${this.apiKey}`
      );

      if (!response.ok) {
        throw new Error(`News API error: ${response.status}`);
      }

      return await response.json();
      */
    } catch (error) {
      console.error('Error searching news:', error);
      throw new Error('Failed to search news');
    }
  }
}

export const newsAPIService = new NewsAPIService();
export default newsAPIService;
