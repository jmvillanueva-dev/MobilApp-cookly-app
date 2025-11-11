import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * StorageService - Servicio de almacenamiento multiplataforma
 *
 * Maneja el almacenamiento local de forma consistente entre:
 * - React Native (usando AsyncStorage)
 * - Web (usando localStorage como fallback)
 */
export class StorageService {
  /**
   * Guardar un valor
   */
  static async setItem(key: string, value: string): Promise<void> {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (error) {
      console.error("Error guardando en storage:", error);
    }
  }

  /**
   * Obtener un valor
   */
  static async getItem(key: string): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(key);
    } catch (error) {
      console.error("Error obteniendo del storage:", error);
      return null;
    }
  }

  /**
   * Eliminar un valor
   */
  static async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error("Error eliminando del storage:", error);
    }
  }

  /**
   * Limpiar todo el storage (usar con cuidado)
   */
  static async clear(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error("Error limpiando storage:", error);
    }
  }
}
