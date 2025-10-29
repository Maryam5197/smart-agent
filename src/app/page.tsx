"use client";
import React, { useState } from "react";
import AgentInput from "../components/AgentInput";
import AgentResponse from "../components/AgentResponse";

const Page = () => {
  const [response, setResponse] = useState("");

  const handleGoal = (goal: string) => {
    if (!goal.trim()) return;
    // Simple agentic logic (mock reasoning)
    const plan = `
🔍 Goal: ${goal}
🧩 Steps:
1️⃣ سمجھو مقصد کیا ہے۔
2️⃣ اس کو مکمل کرنے کے لیے 3 اقدامات سوچو۔
3️⃣ ہر قدم کا نتیجہ لکھو۔
✅ مکمل!
`;
    setResponse(plan);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-6">
      <h1 className="text-4xl font-bold mb-6 text-center">
        🧠 Smart Agent Assistant
      </h1>
      <AgentInput onSubmit={handleGoal} />
      <AgentResponse response={response} />
    </div>
  );
};

export default Page;
