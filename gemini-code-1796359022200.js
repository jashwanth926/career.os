let activeTrackKey = "ai";

function switchTab(tab) {
  ["discover", "roadmap", "projects", "agent"].forEach(t => {
    document.getElementById(`view-${t}`).classList.toggle("hidden", t !== tab);
    document.getElementById(`tab-${t}`).classList.toggle("tab-active", t === tab); }); renderAll(); }  function selectTrack(key) { activeTrackKey = key; renderAll(); }  function toggleMilestone(id) { const item = CAREERS[activeTrackKey].milestones.find(m => m.id === id); if (item) item.done = !item.done; renderAll(); }  function toggleProject(id) { const proj = CAREERS[activeTrackKey].projects.find(p => p.id === id); if (proj) proj.built = !proj.built; renderAll(); }  function renderAll() { const track = CAREERS[activeTrackKey]; const totalItems = track.milestones.length + track.projects.length; const completedItems = track.milestones.filter(m => m.done).length + track.projects.filter(p => p.built).length; const pct = Math.round((completedItems / totalItems) * 100);  document.getElementById("header-track").textContent = track.name; document.getElementById("header-progress").textContent = `${pct}%`;

  // Block 1: Track cards
  document.getElementById("track-cards").innerHTML = Object.entries(CAREERS)
    .map(([key, c]) => {
      const isSelected = key === activeTrackKey;
      return `
        <div onclick="selectTrack('${key}')" class="cursor-pointer p-4 rounded-xl border transition ${
          isSelected
            ? "border-blue-600 bg-blue-50/40 ring-1 ring-blue-600"
            : "border-slate-200 hover:border-slate-300 bg-white"
        }">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-blue-600">${c.name}</span>${isSelected ? '<span class="text-[11px] bg-blue-600 text-white px-2 py-0.5 rounded-full">Active</span>' : ""}
          </div>
          <h3 class="font-bold text-slate-900 text-sm mt-2">${c.title}</h3>
          <p class="text-xs text-slate-500 mt-1.5">Stream: <strong class="text-slate-700">${c.stream}</strong></p>
        </div>
      `;
    })
    .join("");

  document.getElementById("discover-selected-stream").textContent = track.stream;
  document.getElementById("discover-reason").textContent = track.reason;

  // Block 2: Roadmap milestones
  const doneCount = track.milestones.filter(m => m.done).length;
  document.getElementById("roadmap-counter").textContent = `${doneCount} of${track.milestones.length} milestones completed`;

  document.getElementById("roadmap-list").innerHTML = track.milestones
    .map(m => `
      <label class="flex items-start gap-3 p-3.5 rounded-lg border ${
        m.done ? "bg-emerald-50/40 border-emerald-200" : "bg-white border-slate-200"
      } cursor-pointer">
        <input type="checkbox" ${m.done ? "checked" : ""} onchange="toggleMilestone('${m.id}')" class="mt-1 h-4 w-4 accent-blue-600" />
        <div class="flex