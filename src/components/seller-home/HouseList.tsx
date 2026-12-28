"use client";
import type { ReactNode } from "react";
import { useState } from "react";

// This is a seller's worksheet. No lead fields, tracking calls or auto-save.
export function HouseList({
  onAsk,
  action,
}: {
  onAsk?: () => void;
  action?: ReactNode;
}) {
  const prompts = [
    ["Take with me", "Family photos, papers, the workbench"],
    ["Leave if possible", "Sofa, spare fridge, boxes in the garage"],
    ["Decide together", "My sister may want the dining table"],
  ];
  const [notes, set] = useState(["", "", ""]);
  const [saved, update] = useState(false);
  const save = () => {
    const text = [
      "House walkthrough • My copy",
      "",
      ...prompts.map(
        ([label], i) =>
          label + "\n" + (notes[i].trim() || "_____________________") + "\n",
      ),
      "Ask every buyer",
      "Who will take the remaining items?",
      "What will cleanup cost me? Is it already in the price?",
      "When can I make my last trip?",
      "Who will sign and close?",
      "Get the answers in writing before agreeing.",
    ].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    a.download = "House walkthrough.txt";
    a.click();
    update(true);
    window.setTimeout(() => URL.revokeObjectURL(a.href), 15000);
  };
  return (
    <div className="walksheet">
      <p className="little">Your walkthrough</p>
      <h2>What can I leave behind?</h2>
      <p>
        Use this list as you walk through the house. You can show a buyer what you’d like to leave and ask what it would cost.
      </p>
      {prompts.map(([label, sample], i) => (
        <label key={label}>
          {label}
          <input
            type="text"
            autoComplete="off"
            placeholder={sample}
            value={notes[i]}
            maxLength={280}
            onChange={(e) => {
              set(notes.map((v, j) => (j === i ? e.target.value : v)));
              update(false);
            }}
          />
        </label>
      ))}
      <div className="actions">
        <button type="button" onClick={save}>
          Save my list ↓
        </button>
        {onAsk ? (
          <button type="button" onClick={onAsk}>
            Ask about cleanup →
          </button>
        ) : (
          action
        )}
      </div>
      <p className="private" role="status">
        {saved ? "Your copy includes four questions for any buyer. " : ""}We
        don’t receive this list. Save a copy before you leave.
      </p>
    </div>
  );
}
