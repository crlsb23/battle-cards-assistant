"use client";

import { useState, useEffect } from "react";

type Competitor = {
  id?: string;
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

type Props = {
  competitor?: Competitor | null;
  onSubmit: (data: Competitor) => void;
  onCancel: () => void;
};

export default function CompetitorForm({ competitor, onSubmit, onCancel }: Props) {
  const [formData, setFormData] = useState({
    name: "",
    website: "",
    description: "",
    strengths: "",
    weaknesses: "",
    objections: "",
    talkTracks: "",
    pricing: "",
    notes: "",
  });

  useEffect(() => {
    if (competitor) {
      setFormData({
        name: competitor.name || "",
        website: competitor.website || "",
        description: competitor.description || "",
        strengths: parseJsonToText(competitor.strengths),
        weaknesses: parseJsonToText(competitor.weaknesses),
        objections: parseJsonToText(competitor.objections),
        talkTracks: parseJsonToText(competitor.talkTracks),
        pricing: competitor.pricing || "",
        notes: competitor.notes || "",
      });
    }
  }, [competitor]);

  function parseJsonToText(value: string | null): string {
    if (!value) return "";
    try {
      const arr = JSON.parse(value);
      return Array.isArray(arr) ? arr.join("\n") : value;
    } catch {
      return value;
    }
  }

  function textToJsonArray(text: string): string {
    const lines = text.split("\n").filter((line) => line.trim());
    return JSON.stringify(lines);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      id: competitor?.id,
      name: formData.name,
      website: formData.website || null,
      description: formData.description || null,
      strengths: formData.strengths ? textToJsonArray(formData.strengths) : null,
      weaknesses: formData.weaknesses ? textToJsonArray(formData.weaknesses) : null,
      objections: formData.objections ? textToJsonArray(formData.objections) : null,
      talkTracks: formData.talkTracks ? textToJsonArray(formData.talkTracks) : null,
      pricing: formData.pricing || null,
      notes: formData.notes || null,
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
        <h2 className="text-2xl font-bold mb-4">
          {competitor ? "Edit Competitor" : "Add Competitor"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Website
            </label>
            <input
              type="url"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={2}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Strengths (one per line)
            </label>
            <textarea
              value={formData.strengths}
              onChange={(e) => setFormData({ ...formData, strengths: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="Fast onboarding&#10;Strong integrations&#10;Good support"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Weaknesses (one per line)
            </label>
            <textarea
              value={formData.weaknesses}
              onChange={(e) => setFormData({ ...formData, weaknesses: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="Expensive&#10;Limited customization&#10;Poor mobile experience"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Objection Handlers (one per line)
            </label>
            <textarea
              value={formData.objections}
              onChange={(e) => setFormData({ ...formData, objections: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="When they say X is cheaper: Emphasize our ROI..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Talk Tracks (one per line)
            </label>
            <textarea
              value={formData.talkTracks}
              onChange={(e) => setFormData({ ...formData, talkTracks: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="For enterprise deals: Focus on security..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Pricing Info
            </label>
            <textarea
              value={formData.pricing}
              onChange={(e) => setFormData({ ...formData, pricing: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={2}
              placeholder="Starts at $99/mo, Enterprise tier at $499/mo"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Additional Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={2}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              {competitor ? "Update" : "Add"} Competitor
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
