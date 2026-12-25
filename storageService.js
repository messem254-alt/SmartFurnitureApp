
import AsyncStorage from "@react-native-async-storage/async-storage";

const FAVORITES_KEY = "favorite_furniture";

const storageService = {
  // Save favorite furniture
  saveFavorites: async (favorites) => {
    try {
      await AsyncStorage.setItem(
        FAVORITES_KEY,
        JSON.stringify(favorites)
      );
      return true;
    } catch (error) {
      console.log("Error saving favorites:", error);
      return false;
    }
  },

  // Get saved favorite furniture
  getFavorites: async () => {
    try {
      const data = await AsyncStorage.getItem(FAVORITES_KEY);

      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.log("Error loading favorites:", error);
      return [];
    }
  },

  // Add furniture to favorites
  addFavorite: async (furniture) => {
    try {
      const favorites =
        await storageService.getFavorites();

      const alreadyExists = favorites.some(
        item => item.id === furniture.id
      );

      if (!alreadyExists) {
        favorites.push(furniture);
        await storageService.saveFavorites(favorites);
      }

      return true;
    } catch (error) {
      console.log("Error adding favorite:", error);
      return false;
    }
  },

  // Remove furniture from favorites
  removeFavorite: async (id) => {
    try {
      const favorites =
        await storageService.getFavorites();

      const updatedFavorites = favorites.filter(
        item => item.id !== id
      );

      await storageService.saveFavorites(updatedFavorites);
      return true;
    } catch (error) {
      console.log("Error removing favorite:", error);
      return false;
    }
  }
};

export default storageService;
