import { useTenancyStore } from "@/stores/tenancy.store";
import type { INotification, ITenancyKeys } from "@/types/generic";

const dbVersion = 1;
const sessionStoreName = 'session';

let dbInstance: IDBDatabase | null = null;

/**
 * Inicializa la base de datos y la tabla si no existen
 */
function createDatabase(): Promise<IDBDatabase> {
  const tenancyStore =  useTenancyStore();
  const databaseName = `trip-control-${tenancyStore.subdomain}`;
  return new Promise((resolve, reject) => {
    if (dbInstance) {
      resolve(dbInstance);
      return;
    }

    const request: IDBOpenDBRequest = indexedDB.open(databaseName, dbVersion);

    request.onupgradeneeded = (event: IDBVersionChangeEvent) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(sessionStoreName)) {
        const tenancyDataStore = db.createObjectStore(sessionStoreName, { keyPath: 'id', autoIncrement:true });
        tenancyDataStore.createIndex('property', 'property', { unique: true });
        tenancyDataStore.createIndex('value', 'value', { unique: false });
      }
    };

    request.onsuccess = () => {
      dbInstance = request.result;
      resolve(dbInstance);
    };

    request.onerror = () => {
      reject([{
        title: 'Problema al procesar base de datos local',
        text: 'No fue posible establecer conexión con la base de datos',
        type: 'error'
      }] as Array<INotification>)
    };
  });
}


async function addData<T>(store: IDBObjectStore, storeName: string, data: T): Promise<boolean> {
  return new Promise((resolve, reject) => {
    const request = store.add(data);
    request.onsuccess = () => resolve(true);
    request.onerror = () => reject([
      {
        title: 'Problema al procesar base de datos local',
        text: `No se han podido agregar datos a la bodega ${storeName}`,
        type: 'error'
      }
    ] as Array<INotification>);
  });
}

function addSessionData(data: Array<ISessionKeys>): Promise<void> {
  return new Promise((resolve, reject) => {
    createDatabase().then((db) => {
      const tx = db.transaction([sessionStoreName], 'readwrite');
      const store = tx.objectStore(sessionStoreName);
      Promise.all(
        data.map((e) => addData(store, sessionStoreName, e))
      ).then(() =>{
        resolve();
      }).catch((error) => {
        reject(error);
      });
    }).catch((error) => {
        reject(error);
    });
  });
}

/**
 * Obtiene múltiples valores por sus claves
 * @param keys Arreglo de claves
 * @returns Objeto con clave-valor de los registros encontrados
 */
/*async function getTenancyDataByKeys(keys: string[]): Promise<Record<string, string>> {
  const result: Record<string, string> = {};

  try {
    const db = await createDatabase();
    const tx = db.transaction([tenancyStoreName], 'readonly');
    const tenancyStore = tx.objectStore(tenancyStoreName);
    const promises = keys.map(
      (key) =>
        new Promise<void>((resolve) => {
          const request = tenancyStore.get(key);
          request.onsuccess = () => {
            if (request.result) {
              result[key] = request.result.value;
            }
            resolve();
          };
          request.onerror = () => {
            console.warn(`No se pudo obtener el valor para la clave: ${key}`);
            resolve();
          };
        })
    );

    await Promise.all(promises);
    return result;
  } catch (error) {
    throw new Error('Error en getTenancyDataByKeys');
  }
}*/

export function useIndexedDB() {
  return {
    addSessionData,
    //getTenancyDataByKeys,
  };
}
