"use client";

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

type Props = {
  competitor: Competitor;
  onEdit: (competitor: Competitor) => void;
  onDelete: (id: string) => void;
};

function parseJsonArray(value: string | null): string[] {
  if (!value) return [];
  try {
    return JSON.parse(value);
  } catch {
    return value ? [value] : [];
  }
}

export default function CompetitorCard({ competitor, onEdit, onDelete }: Props) {
  const strengths = parseJsonArray(competitor.strengths);
  const weaknesses = parseJsonArray(competitor.weaknesses);
  const objections = parseJsonArray(competitor.objections);
  const talkTracks = parseJsonArray(competitor.talkTracks);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{competitor.name}</h3>
          {competitor.website && (
            <a
              href={competitor.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline text-sm"
            >
              {competitor.website}
            </a>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(competitor)}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(competitor.id)}
            className="text-red-600 hover:text-red-800 text-sm font-medium"
          >
            Delete
          </button>
        </div>
      </div>

      {competitor.description && (
        <p className="text-gray-600 mb-4">{competitor.description}</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {strengths.length > 0 && (
          <div>
            <h4 className="font-semibold text-green-700 mb-2">Strengths</h4>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              {strengths.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        )}

        {weaknesses.length > 0 && (
          <div>
            <h4 className="font-semibold text-red-700 mb-2">Weaknesses</h4>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              {weaknesses.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </div>
        )}

        {objections.length > 0 && (
          <div>
            <h4 className="font-semibold text-orange-700 mb-2">Objection Handlers</h4>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              {objections.map((o, i) => (
                <li key={i}>{o}</li>
              ))}
            </ul>
          </div>
        )}

        {talkTracks.length > 0 && (
          <div>
            <h4 className="font-semibold text-purple-700 mb-2">Talk Tracks</h4>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              {talkTracks.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {competitor.pricing && (
        <div className="mt-4">
          <h4 className="font-semibold text-gray-700 mb-1">Pricing</h4>
          <p className="text-sm text-gray-600">{competitor.pricing}</p>
        </div>
      )}

      {competitor.notes && (
        <div className="mt-4">
          <h4 className="font-semibold text-gray-700 mb-1">Notes</h4>
          <p className="text-sm text-gray-600">{competitor.notes}</p>
        </div>
      )}
    </div>
  );
}
