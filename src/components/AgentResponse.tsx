"use client";
import React from "react";

type Props = {
  response: string;
};

const AgentResponse: React.FC<Props> = ({ response }) => {
  if (!response) return null;

  return (
    <div className="bg-gray-800 p-4 mt-6 rounded-xl w-full max-w-md text-left whitespace-pre-line">
      {response}
    </div>
  );
};

export default AgentResponse;
