"use client";
import React, { useState } from "react";

type Props = {
  onSubmit: (goal: string) => void;
};

const AgentInput: React.FC<Props> = ({ onSubmit }) => {
  const [goal, setGoal] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(goal);
    setGoal("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md flex items-center gap-2"
    >
      <input
        type="text"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
        placeholder="Enter your goal..."
        className="flex-1 p-3 rounded-lg text-black outline-none"
      />
      <button
        type="submit"
        className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Generate Plan
      </button>
    </form>
  );
};

export default AgentInput;
