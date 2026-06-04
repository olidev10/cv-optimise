"use client";

import { useState, useEffect, useCallback } from "react";
import { ResumeData } from "./types";
import { sampleResume } from "./sampleData";

const STORAGE_KEY = "resume_builder_data";

function generateId() {
  return `resume_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function useResumes() {
  const [resumes, setResumes] = useState<ResumeData[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setResumes(JSON.parse(raw));
      } else {
        // Seed with sample data on first load
        const initial = [sampleResume];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
        setResumes(initial);
      }
    } catch {
      setResumes([]);
    }
    setLoaded(true);
  }, []);

  const persist = useCallback((data: ResumeData[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setResumes(data);
  }, []);

  const createResume = useCallback(
    (data: ResumeData) => {
      const now = new Date().toISOString();
      const newResume: ResumeData = {
        ...data,
        id: generateId(),
        meta: {
          title: data.meta?.title ?? `Resume ${new Date().toLocaleDateString()}`,
          createdAt: now,
          updatedAt: now,
        },
      };
      persist([...resumes, newResume]);
      return newResume.id;
    },
    [resumes, persist]
  );

  const updateResume = useCallback(
    (id: string, data: Partial<ResumeData>) => {
      const updated = resumes.map((r) =>
        r.id === id
          ? { ...r, ...data, meta: { ...r.meta, ...data.meta, updatedAt: new Date().toISOString() } }
          : r
      );
      persist(updated);
    },
    [resumes, persist]
  );

  const deleteResume = useCallback(
    (id: string) => {
      persist(resumes.filter((r) => r.id !== id));
    },
    [resumes, persist]
  );

  const getResume = useCallback(
    (id: string) => resumes.find((r) => r.id === id) ?? null,
    [resumes]
  );

  return { resumes, loaded, createResume, updateResume, deleteResume, getResume };
}
