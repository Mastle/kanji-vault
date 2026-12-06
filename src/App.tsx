import { useState } from "react";

const STARTER_CARDS = [
  {
    id: "1",
    character: "火",
    onyomi: "カ",
    kunyomi: "ひ",
    meanings: "fire",
    notes: "Looks like flames rising.",
    intervalLabel: "1d",
  },
  {
    id: "2",
    character: "水",
    onyomi: "スイ",
    kunyomi: "みず",
    meanings: "water",
    notes: "Flowing stream in the center.",
    intervalLabel: "2d",
  },
];

export default function App() {
  const [cards, setCards] = useState(STARTER_CARDS);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const currentCard = cards[index];

  function handleNext(ratingLabel: string) {
    setRevealed(false);
    setIndex((prev) => (prev + 1) % cards.length);
    void ratingLabel;
  }

  function handleAddCard(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const character = String(formData.get("character") ?? "").trim();
    const meanings = String(formData.get("meanings") ?? "").trim();
    if (!character || !meanings) return;

    setCards((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        character,
        onyomi: String(formData.get("onyomi") ?? "").trim(),
        kunyomi: String(formData.get("kunyomi") ?? "").trim(),
        meanings,
        notes: String(formData.get("notes") ?? "").trim(),
        intervalLabel: "10m",
      },
    ]);
    e.currentTarget.reset();
  }

  return (
    <main className="mx-auto max-w-xl space-y-8 p-6">
      <section className="rounded-xl border p-6 text-center shadow-sm">
        <div className="text-6xl font-bold">{currentCard.character}</div>

        {revealed ? (
          <div className="mt-6 space-y-3 text-left">
            <p>
              <strong>Meaning:</strong> {currentCard.meanings}
            </p>
            <p>
              <strong>On / Kun:</strong> {currentCard.onyomi || "—"} /{" "}
              {currentCard.kunyomi || "—"}
            </p>
            {currentCard.notes && (
              <p className="text-sm opacity-80">{currentCard.notes}</p>
            )}
            <div className="flex flex-wrap gap-2 pt-4">
              {["Again", "Hard", "Good", "Easy"].map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => handleNext(label)}
                  className="rounded border px-3 py-1.5 text-sm font-medium"
                >
                  {label} ({currentCard.intervalLabel})
                </button>
              ))}
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="mt-6 rounded border px-4 py-2 text-sm font-medium"
          >
            Show Answer
          </button>
        )}
      </section>

      <form
        onSubmit={handleAddCard}
        className="space-y-3 rounded-xl border p-6"
      >
        <h2 className="text-lg font-semibold">Quick Add Kanji</h2>
        <div className="grid grid-cols-2 gap-3">
          <input
            name="character"
            placeholder="Kanji (e.g. 山)"
            className="rounded border px-3 py-2 text-sm"
          />
          <input
            name="meanings"
            placeholder="Meaning (e.g. mountain)"
            className="rounded border px-3 py-2 text-sm"
          />
          <input
            name="onyomi"
            placeholder="Onyomi (e.g. サン)"
            className="rounded border px-3 py-2 text-sm"
          />
          <input
            name="kunyomi"
            placeholder="Kunyomi (e.g. やま)"
            className="rounded border px-3 py-2 text-sm"
          />
        </div>
        <input
          name="notes"
          placeholder="Notes / mnemonic"
          className="w-full rounded border px-3 py-2 text-sm"
        />
        <button
          type="submit"
          className="rounded border px-4 py-2 text-sm font-medium"
        >
          Add Card
        </button>
      </form>
    </main>
  );
}
/*steppu:
  1- add tailwind and shadcn
  2- start fleshing out the actual features that are necessary for the first version of the app


  */
