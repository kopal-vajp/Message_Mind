"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { ProcessedUser, processDataset } from './data-processor';
import Papa from 'papaparse';
import { supabase } from './supabase';

interface DataContextType {
  data: ProcessedUser[];
  rawData: any[];
  isLoading: boolean;
  setData: (data: any[]) => void;
  uploadData: (file: File) => void;
  clearData: () => void;
  syncWithSupabase: () => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [data, setDataState] = useState<ProcessedUser[]>([]);
  const [rawData, setRawData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize data
  useEffect(() => {
    const init = async () => {
      // 1. Try to load from localStorage first for speed
      const savedData = localStorage.getItem('messagemind_data');
      if (savedData) {
        try {
          const parsed = JSON.parse(savedData);
          setRawData(parsed);
          setDataState(processDataset(parsed));
          setIsLoading(false);
          
          // Optionally sync with cloud in background
          syncWithSupabase();
          return;
        } catch (e) {
          console.error("Failed to parse saved data", e);
        }
      }

      // 2. Try to fetch from Supabase
      const { data: cloudData, error } = await supabase
        .from('customer_data')
        .select('*')
        .order('created_at', { ascending: false });

      if (cloudData && cloudData.length > 0) {
        const extracted = cloudData.map(item => item.payload);
        setRawData(extracted);
        setDataState(processDataset(extracted));
        localStorage.setItem('messagemind_data', JSON.stringify(extracted));
        setIsLoading(false);
      } else {
        // 3. Fallback to demo data
        fetch("/demo-data.csv")
          .then((res) => res.text())
          .then((csv) => {
            Papa.parse(csv, {
              header: true,
              skipEmptyLines: true,
              complete: (results) => {
                setRawData(results.data);
                setDataState(processDataset(results.data));
                setIsLoading(false);
              },
            });
          })
          .catch(() => setIsLoading(false));
      }
    };

    init();
  }, []);

  const syncWithSupabase = async () => {
    try {
      const { data: cloudData, error } = await supabase
        .from('customer_data')
        .select('payload')
        .order('created_at', { ascending: false });

      if (cloudData && cloudData.length > 0) {
        const extracted = cloudData.map(item => item.payload);
        setRawData(extracted);
        setDataState(processDataset(extracted));
        localStorage.setItem('messagemind_data', JSON.stringify(extracted));
      }
    } catch (e) {
      console.warn("Supabase sync failed, using local data", e);
    }
  };

  const updateData = (newData: any[]) => {
    setRawData(newData);
    setDataState(processDataset(newData));
    localStorage.setItem('messagemind_data', JSON.stringify(newData));
  };

  const uploadData = async (file: File) => {
    setIsLoading(true);
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        const newData = results.data;
        updateData(newData);

        // Upload to Supabase
        try {
          // In a real scenario, we'd clear old data or use a session ID
          // For simplicity, we'll just insert the new batch
          const rowsToInsert = newData.map(row => ({
            payload: row,
            user_id: row.user_id || row.id || 'anonymous'
          }));

          const { error } = await supabase
            .from('customer_data')
            .insert(rowsToInsert);

          if (error) console.error("Supabase upload error:", error);
        } catch (e) {
          console.error("Cloud upload failed", e);
        }

        setIsLoading(false);
      },
    });
  };

  const clearData = async () => {
    setRawData([]);
    setDataState([]);
    localStorage.removeItem('messagemind_data');
    
    // Also clear from Supabase
    try {
      await supabase
        .from('customer_data')
        .delete()
        .neq('id', 0); // Delete all
    } catch (e) {
      console.error("Failed to clear cloud data", e);
    }
  };

  return (
    <DataContext.Provider value={{ 
      data, 
      rawData, 
      isLoading, 
      setData: updateData, 
      uploadData, 
      clearData,
      syncWithSupabase
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
