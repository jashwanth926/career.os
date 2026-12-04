let activeTrackKey = "ai";

function switchTab(tab) {
  ["discover", "roadmap", "projects", "agent"].forEach(t => {
    document.getElementById(`view-${t}`).classList.toggle("hidden", t !== tab);
    document.getElementById(`tab-${t}`).classList.toggle("tab-active", t === tab);
  });
  renderAll();
}

function selectTrack(key) {
  activeTrackKey = key;
  renderAll();
}

function toggleMilestone(id) {
  const item = CAREERS[activeTrackKey].milestones.find(m => m.id === id);
  if (item) item.done = !item.done;
  renderAll();
}

function toggleProject(id) {
  const proj = CAREERS[activeTrackKey].projects.find(p => p.id === id);
  if (proj) proj.built = !proj.built;
  renderAll();
}

function renderAll() {
  const track = CAREERS[activeTrackKey];
  const totalItems = track.milestones.length + track.projects.length;
  const completedItems =
    track.milestones.filter(m => m.done).length +
    track.projects.filter(p => p.built).length;
  const pct = Math.round((