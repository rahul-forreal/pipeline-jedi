import "./tambo/registry";
import TamboRenderer from "./tambo/TamboRenderer";
import { useState } from "react";
import { registry } from "./tambo/registry";
import { decideComponent, generateAIResponse } from "./tambo/tools";
import { builds, logs, metrics } from "./data/mockData";
import ChatMessage from "./components/ChatMessage";

function App() {
  const [chatTurns, setChatTurns] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = e.target.query.value;

    const compKey = decideComponent(msg);
    const Selected = registry[compKey];
    const aiText = generateAIResponse(compKey);

    let props = {};

    if (compKey === "logs") props = { log: logs[22] };
    if (compKey === "metrics") props = { data: metrics };
    if (compKey === "buildHistory") props = { builds };
    if (compKey === "pipelineStatus") props = { builds };

    setChatTurns(prev => [
      ...prev,
      {
        user: msg,
        ai: aiText,
        compKey,
        props
      }
    ]);

    e.target.reset();
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center">

      <h1 className="text-4xl font-bold mt-6">Pipeline Jedi</h1>

      {/* Chat Container */}
      <div className="w-full max-w-2xl mt-6 p-4 bg-gray-800 rounded-xl h-[60vh] overflow-y-auto">

        {chatTurns.map((turn, i) => (
  <div key={i} className="mb-6">

    <ChatMessage role="user" text={turn.user} />
    <ChatMessage role="ai" text={turn.ai} />

    {turn.compKey && (
      <div className="mt-3">
        <TamboRenderer name={turn.compKey} props={turn.props} />
      </div>
    )}

  </div>
))}


      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl p-4 flex gap-2"
      >
        <input
          name="query"
          className="flex-1 p-3 rounded-lg text-white"
          placeholder="Ask DevOps command..."
        />

        <button className="bg-blue-600 px-4 py-2 rounded-lg">
          Send
        </button>
      </form>

    </div>
  );
}

export default App;
