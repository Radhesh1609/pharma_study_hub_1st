import ZAI from 'z-ai-web-dev-sdk';

// API service for external integrations

export interface SearchResult {
  url: string;
  name: string;
  snippet: string;
  host_name: string;
  rank: number;
  date: string;
  favicon: string;
}

export interface DrugInfo {
  name: string;
  description: string;
  category: string;
  interactions?: string[];
  sideEffects?: string[];
  dosage?: string;
}

class ApiService {
  private zai: any = null;

  async initialize() {
    try {
      this.zai = await ZAI.create();
      return true;
    } catch (error) {
      console.error('Failed to initialize ZAI:', error);
      return false;
    }
  }

  // Wikipedia API integration
  async searchWikipedia(query: string, num: number = 5): Promise<SearchResult[]> {
    try {
      if (!this.zai) {
        await this.initialize();
      }

      const searchResult = await this.zai.functions.invoke("web_search", {
        query: `site:wikipedia.org ${query}`,
        num
      });

      return searchResult || [];
    } catch (error) {
      console.error('Wikipedia search failed:', error);
      return [];
    }
  }

  // RxNav API integration for drug information
  async getDrugInfo(drugName: string): Promise<DrugInfo | null> {
    try {
      if (!this.zai) {
        await this.initialize();
      }

      // Use web search to find drug information
      const searchResults = await this.zai.functions.invoke("web_search", {
        query: `${drugName} drug information medical uses dosage`,
        num: 3
      });

      if (searchResults && searchResults.length > 0) {
        // Extract drug information from search results
        const firstResult = searchResults[0];
        return {
          name: drugName,
          description: firstResult.snippet,
          category: "Prescription Drug",
          interactions: [],
          sideEffects: [],
          dosage: "Consult healthcare provider"
        };
      }

      return null;
    } catch (error) {
      console.error('Drug info search failed:', error);
      return null;
    }
  }

  // OpenFDA API integration
  async searchOpenFDA(query: string): Promise<any[]> {
    try {
      if (!this.zai) {
        await this.initialize();
      }

      const searchResults = await this.zai.functions.invoke("web_search", {
        query: `site:fda.gov ${query} drug label`,
        num: 5
      });

      return searchResults || [];
    } catch (error) {
      console.error('OpenFDA search failed:', error);
      return [];
    }
  }

  // Generic web search for study materials
  async searchStudyMaterials(topic: string): Promise<SearchResult[]> {
    try {
      if (!this.zai) {
        await this.initialize();
      }

      const searchResults = await this.zai.functions.invoke("web_search", {
        query: `${topic} pharmacy study materials educational resources`,
        num: 10
      });

      return searchResults || [];
    } catch (error) {
      console.error('Study materials search failed:', error);
      return [];
    }
  }

  // Get drug of the day
  async getDrugOfTheDay(): Promise<DrugInfo | null> {
    const commonDrugs = [
      "Metformin", "Lisinopril", "Atorvastatin", "Albuterol", "Omeprazole",
      "Metoprolol", "Losartan", "Hydrochlorothiazide", "Sertraline", "Montelukast"
    ];

    const randomDrug = commonDrugs[Math.floor(Math.random() * commonDrugs.length)];
    return await this.getDrugInfo(randomDrug);
  }

  // Generate educational images
  async generateEducationalImage(prompt: string): Promise<string | null> {
    try {
      if (!this.zai) {
        await this.initialize();
      }

      const response = await this.zai.images.generations.create({
        prompt: `Educational diagram for pharmacy students: ${prompt}`,
        size: "1024x1024"
      });

      return response.data[0].base64;
    } catch (error) {
      console.error('Image generation failed:', error);
      return null;
    }
  }
}

export const apiService = new ApiService();