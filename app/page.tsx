"use client";

import { useState, useEffect } from "react";
import CompetitorCard from "@/components/CompetitorCard";
import CompetitorForm from "@/components/CompetitorForm";
import AiChat from "@/components/AiChat";

type Competitor = {
  id: string;
  name: string;
  website: string | null;
  description: string | null;
  strengths: string | null;
  weaknesses: string | null;
  objections: string | null;
  talkTracks: string | null;
  pricing: string | null;
  notes: string | null;
};

export default function Home() {
  const [competitors, setCompetitors] = useState<Competitor[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingCompetitor, setEditingCompetitor] = useState<Competitor | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"cards" | "chat">("cards");

  useEffect(() => {
    fetchCompetitors();
  }, []);

  const fetchCompetitors = async () => {
    try {
      const res = await fetch("/api/competitors");
      const data = await res.json();
      setCompetitors(data);
    } catch (error) {
      console.error("Failed to fetch competitors:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (data: Partial<Competitor>) => {
    try {
      if (data.id) {
        await fetch(`/api/competitors/${data.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
      } else {
        await fetch("/api/competitors", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
      }
      fetchCompetitors();
      setShowForm(false);
      setEditingCompetitor(null);
    } catch (error) {
      console.error("Failed to save competitor:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this competitor?")) return;
    try {
      await fetch(`/api/competitors/${id}`, { method: "DELETE" });
      fetchCompetitors();
    } catch (error) {
      console.error("Failed to delete competitor:", error);
    }
  };

  const handleEdit = (competitor: Competitor) => {
    setEditingCompetitor(competitor);
    setShowForm(true);
  };

  return (
    <main className="container mx-auto px-4 py-8 max-w-6xl">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Battle Cards Assistant</h1>
        <p className="text-gray-600 mt-2">
          Manage competitor intelligence and get AI-powered sales insights
        </p>
      </header>

      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setActiveTab("cards")}
          className={`px-4 py-2 rounded-md font-medium ${
            activeTab === "cards"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          Battle Cards
        </button>
        <button
          onClick={() => setActiveTab("chat")}
          className={`px-4 py-2 rounded-md font-medium ${
            activeTab === "chat"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          AI Chat
        </button>
      </div>

      {activeTab === "cards" && (
        <>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Competitors ({competitors.length})
            </h2>
            <button
              onClick={() => {
                setEditingCompetitor(null);
                setShowForm(true);
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              + Add Competitor
            </button>
          </div>

          {loading ? (
            <div className="text-center py-12 text-gray-500">Loading...</div>
          ) : competitors.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
              <p className="text-gray-500 mb-4">No competitors added yet</p>
              <button
                onClick={() => setShowForm(true)}
                className="text-blue-600 hover:underline"
              >
                Add your first competitor
              </button>
            </div>
          ) : (
            <div className="grid gap-6">
              {competitors.map((competitor) => (
                <CompetitorCard
                  key={competitor.id}
                  competitor={competitor}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </>
      )}

      {activeTab === "chat" && <AiChat />}

      {showForm && (
        <CompetitorForm
          competitor={editingCompetitor}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingCompetitor(null);
          }}
        />
      )}
    </main>
  );
}
