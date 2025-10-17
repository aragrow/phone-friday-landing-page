import React, { useEffect, useState } from 'react';
import AuthorizedLayout from '@/components/backend/AuthorizedLayout';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { FaTrashAlt } from 'react-icons/fa';

function getBalanceColor(amount: number) {
  if (amount < 5) return 'bg-red-700 text-white border-red-900';
  if (amount < 15) return 'bg-yellow-300 text-gray-900 border-yellow-500';
  return 'bg-green-600 text-white border-green-900';
}

enum TabType {
  Numbers = 'Pool Numbers',
  FlowCalls = 'Call Flows',
  RingGroups = 'Ring Groups',
}

export default function SettingsPage() {
  const [tab, setTab] = useState<TabType>(TabType.Numbers);
  const [businessNumbers, setBusinessNumbers] = useState<any[]>([]);
  const [callFlows, setCallFlows] = useState<any[]>([]);
  const [ringGroups, setRingGroups] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [session, setSession] = useState<any>(null);

  const [showAddNumber, setShowAddNumber] = useState(false);
  const [newNumber, setNewNumber] = useState('');
  const [showAddFlow, setShowAddFlow] = useState(false);
  const [showAddRing, setShowAddRing] = useState(false);

  useEffect(() => {
    import('./login').then(({ getSessionUser }) => {
      const s = getSessionUser?.();
      if (!s) {
        setSession({ name: 'Demo User', email: 'demo@example.com' });
      } else {
        setSession(s);
      }
    }).catch(err => {
      setSession({ name: 'Demo User', email: 'demo@example.com' });
    });
  }, []);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setFetchError(null);
      try {
        const res = await fetch('/api/settings', { method: 'GET' });
        if (!res.ok) throw new Error(`Failed to load data: ${res.statusText}`);
        const data = await res.json();
        setBusinessNumbers(data.businessNumbers || []);
        setCallFlows(data.flowCalls || []);
        setRingGroups(data.ringGroup || []);
      } catch (err: any) {
        setBusinessNumbers([]);
        setCallFlows([]);
        setRingGroups([]);
        setFetchError(err?.message || 'Error fetching settings');
      }
      setLoading(false);
    }
    fetchData();
  }, []);

  function handleAddNumber() {
    const trimmed = newNumber.trim();
    if (!trimmed) return;
    setBusinessNumbers([...businessNumbers, { number: trimmed, balance: 0 }]);
    setNewNumber('');
    setShowAddNumber(false);
  }
  function handleDeleteNumber(number: string) {
    setBusinessNumbers(businessNumbers.filter(n => n.number !== number));
  }
  function handleAddFlow() {
    window.alert('Demo: Implement flow builder in production!');
    setShowAddFlow(false);
  }
  function handleDeleteFlow(id: string) {
    setCallFlows(callFlows.filter(f => f.id !== id));
  }
  function handleAddRing() {
    window.alert('Demo: Implement ring group UI in production!');
    setShowAddRing(false);
  }
  function handleDeleteRing(id: string) {
    setRingGroups(ringGroups.filter(g => g.id !== id));
  }
  function handleDeleteAssignedNumber(flowId: string, idx: number) {
    setCallFlows(callFlows.map(flow =>
      flow.id === flowId
        ? { ...flow, assignedNumbers: flow.assignedNumbers.filter((_, i) => i !== idx) }
        : flow
    ));
  }
  function handleDeleteAssignedNumberFromGroup(groupId: string, idx: number) {
    setRingGroups(ringGroups.map(group =>
      group.id === groupId
        ? { ...group, assignedNumbers: group.assignedNumbers.filter((_, i) => i !== idx) }
        : group
    ));
  }
  function onFlowDragEnd(result: any, flowId: string) {
    if (!result.destination) return;
    setCallFlows(callFlows.map(flow => {
      if (flow.id !== flowId) return flow;
      const items = Array.from(flow.assignedNumbers);
      const [removed] = items.splice(result.source.index, 1);
      items.splice(result.destination.index, 0, removed);
      return { ...flow, assignedNumbers: items };
    }));
  }
  function onRingDragEnd(result: any, groupId: string) {
    if (!result.destination) return;
    setRingGroups(ringGroups.map(group => {
      if (group.id !== groupId) return group;
      const items = Array.from(group.assignedNumbers);
      const [removed] = items.splice(result.source.index, 1);
      items.splice(result.destination.index, 0, removed);
      return { ...group, assignedNumbers: items };
    }));
  }

  function renderTabContent() {
    if (loading) return <div className="p-10 text-center text-lg text-gray-400">Loading...</div>;
    if (fetchError) return <div className="p-6 text-center text-red-600">Error: {fetchError}</div>;
    switch (tab) {
      case TabType.Numbers:
        return (
          <>
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded-full font-semibold mb-4"
              onClick={() => setShowAddNumber(true)}
            >
              Request New Number
            </button>
            {showAddNumber && (
              <div className="bg-white border rounded px-3 py-3 mb-4 flex items-center gap-2">
                <input
                  className="px-3 py-2 border rounded font-mono mr-2"
                  placeholder="New Number"
                  value={newNumber}
                  onChange={e => setNewNumber(e.target.value)}
                />
                <button onClick={handleAddNumber} className="bg-green-600 text-white px-4 py-1 rounded">Add</button>
                <button onClick={() => setShowAddNumber(false)} className="bg-gray-300 px-3 py-1 rounded">Cancel</button>
              </div>
            )}
            <table className="w-full font-medium mt-2">
              <thead>
                <tr className="bg-gray-100 text-gray-700">
                  <th className="p-3">Number</th>
                  <th className="p-3">Balance</th>
                  <th className="p-3"></th>
                </tr>
              </thead>
              <tbody>
                {(businessNumbers || []).map((n) => (
                  <tr key={n.number} className="border-t">
                    <td className="p-3">{n.number}</td>
                    <td className="p-3">
                      <span className={`px-4 py-2 rounded-2xl border-2 font-bold text-base ${getBalanceColor(n.balance)}`}>
                        ${n.balance?.toFixed(2) ?? "0.00"}
                      </span>
                    </td>
                    <td className="p-3">
                      <button onClick={() => handleDeleteNumber(n.number)} className="bg-red-600 text-white rounded px-3 py-1">
                        <FaTrashAlt />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        );
      case TabType.FlowCalls:
        return (
          <>
            <button
              className="bg-green-600 text-white px-4 py-2 rounded-full font-semibold mb-4"
              onClick={() => setShowAddFlow(true)}
            >
              Add Call Flow
            </button>
            {showAddFlow && (
              <div className="bg-white border rounded px-4 py-3 mb-4">
                <div className="mb-2">Demo: Implement add flow builder here.</div>
                <button className="bg-blue-600 text-white px-3 py-1 rounded mr-3" onClick={handleAddFlow}>Save Demo Flow</button>
                <button className="bg-gray-300 px-3 py-1 rounded" onClick={() => setShowAddFlow(false)}>Cancel</button>
              </div>
            )}
            {callFlows.map(flow => (
              <div key={flow.id} className="mb-2 p-3 border rounded bg-white shadow">
                <div className="font-semibold text-gray-800 mb-2">{flow.name ?? "Unnamed"}</div>
                <DragDropContext onDragEnd={result => onFlowDragEnd(result, flow.id)}>
                  <Droppable droppableId={flow.id} direction="horizontal">
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className="flex flex-row gap-3 min-h-[40px] items-center py-2"
                        style={{ minHeight: 48 }}
                      >
                        {(flow.assignedNumbers || []).map((num, idx) => (
                          <Draggable key={num + flow.id} draggableId={num + flow.id} index={idx}>
                            {(providedDraggable, snapshot) => (
                              <div
                                ref={providedDraggable.innerRef}
                                {...providedDraggable.draggableProps}
                                className={
                                  "inline-flex items-center font-mono text-xs border px-4 py-2 rounded transition-all duration-200 select-none " +
                                  (snapshot.isDragging
                                    ? "bg-yellow-200 text-yellow-900 border-yellow-700 shadow-lg"
                                    : "bg-blue-100 text-blue-700 border-blue-200"
                                  )
                                }
                                style={{
                                  minWidth: 90,
                                  ...providedDraggable.draggableProps.style,
                                }}
                              >
                                <span
                                  {...providedDraggable.dragHandleProps}
                                  className="cursor-grab"
                                >
                                  {num}
                                </span>
                                <button
                                  className="ml-2 text-red-500 hover:text-red-700"
                                  title="Delete"
                                  onClick={e => {
                                    e.stopPropagation();
                                    handleDeleteAssignedNumber(flow.id, idx);
                                  }}
                                >
                                  <FaTrashAlt />
                                </button>
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </DragDropContext>
              </div>
            ))}
          </>
        );
      case TabType.RingGroups:
        return (
          <>
            <button
              className="bg-purple-600 text-white px-4 py-2 rounded-full font-semibold mb-4"
              onClick={() => setShowAddRing(true)}
            >
              Add Ring Group
            </button>
            {showAddRing && (
              <div className="bg-white border rounded px-4 py-3 mb-4">
                <div className="mb-2">Demo: Implement add group UI here.</div>
                <button className="bg-blue-600 text-white px-3 py-1 rounded mr-3" onClick={handleAddRing}>Save Demo Group</button>
                <button className="bg-gray-300 px-3 py-1 rounded" onClick={() => setShowAddRing(false)}>Cancel</button>
              </div>
            )}
            {ringGroups.map(group => (
              <div key={group.id} className="mb-2 p-3 border rounded bg-white shadow">
                <div className="font-semibold text-gray-800 mb-2">{group.name ?? "Unnamed"}</div>
                <DragDropContext onDragEnd={result => onRingDragEnd(result, group.id)}>
                  <Droppable droppableId={group.id} direction="horizontal">
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className="flex flex-row gap-3 min-h-[40px] items-center py-2"
                        style={{ minHeight: 48 }}
                      >
                        {(group.assignedNumbers || []).map((num, idx) => (
                          <Draggable key={num + group.id} draggableId={num + group.id} index={idx}>
                            {(providedDraggable, snapshot) => (
                              <div
                                ref={providedDraggable.innerRef}
                                {...providedDraggable.draggableProps}
                                className={
                                  "inline-flex items-center font-mono text-xs border px-4 py-2 rounded transition-all duration-200 select-none " +
                                  (snapshot.isDragging
                                    ? "bg-yellow-200 text-yellow-900 border-yellow-700 shadow-lg"
                                    : "bg-purple-100 text-purple-700 border-purple-300"
                                  )
                                }
                                style={{
                                  minWidth: 90,
                                  ...providedDraggable.draggableProps.style,
                                }}
                              >
                                <span
                                  {...providedDraggable.dragHandleProps}
                                  className="cursor-grab"
                                >
                                  {num}
                                </span>
                                <button
                                  className="ml-2 text-red-500 hover:text-red-700"
                                  title="Delete"
                                  onClick={e => {
                                    e.stopPropagation();
                                    handleDeleteAssignedNumberFromGroup(group.id, idx);
                                  }}
                                >
                                  <FaTrashAlt />
                                </button>
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </DragDropContext>
              </div>
            ))}
          </>
        );
      default:
        return null;
    }
  }

  if (!session)
    return (
      <div className="p-10 text-center font-semibold text-gray-700">
        Session not found. Is login working?
      </div>
    );

  const balanceLegend = [
    { color: "bg-red-700 border-red-900", label: "< $5 Low", text: "text-white" },
    { color: "bg-yellow-300 border-yellow-500", label: "< $15 Moderate", text: "text-gray-900" },
    { color: "bg-green-600 border-green-900", label: "≥ $15 Healthy", text: "text-white" }
  ];

  return (
    <AuthorizedLayout>
      <main className="max-w-5xl mx-auto pt-8 px-4">
        <section className="mb-8 rounded-xl bg-white/80 shadow-lg border border-gray-100 p-7 flex flex-col md:flex-row items-center md:items-start md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              Settings for {session.name}
            </h1>
            <p className="text-base text-gray-600">
              Client Email:&nbsp;
              <span className="font-mono bg-blue-50 text-blue-700 rounded px-2 py-1">{session.email}</span>
            </p>
          </div>
          <div className="flex gap-4 mt-2 md:mt-0">
            {balanceLegend.map(l => (
              <span
                key={l.label}
                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border font-semibold text-xs md:text-sm ${l.color} ${l.text}`}
                aria-label={l.label}
              >
                {l.label}
              </span>
            ))}
          </div>
        </section>
        <div className="flex gap-2 mb-8 border-b border-gray-200">
          {Object.values(TabType).map(tabName => (
            <button
              key={tabName}
              className={
                "px-4 py-2 font-semibold border-b-2 " +
                (tab === tabName
                  ? "border-blue-600 text-blue-700"
                  : "border-transparent text-gray-500 hover:text-blue-700")
              }
              onClick={() => setTab(tabName as TabType)}
            >
              {tabName}
            </button>
          ))}
        </div>
        {renderTabContent()}
      </main>
    </AuthorizedLayout>
  );
}