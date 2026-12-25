
const API_URL = "https://dummyjson.com/products/category/furniture";

const apiService = {

  // Fetch furniture products from external API
  getFurniture: async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to fetch furniture data");
      }

      const data = await response.json();

      return data.products || [];

    } catch (error) {
      console.log("API Error:", error.message);
      throw error;
    }
  },

  // Fetch a single furniture product
  getFurnitureById: async (id) => {
    try {
      const response = await fetch(
        `https://dummyjson.com/products/${id}`
      );

      if (!response.ok) {
        throw new Error("Product not found");
      }

      return await response.json();

    } catch (error) {
      console.log("Product API Error:", error.message);
      throw error;
    }
  }

};

export default apiService;
