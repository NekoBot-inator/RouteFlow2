// Multimodal Time-Dependent Transit Router for Jabodetabek

window.TRANSIT_ROUTER = (function () {
  const { NODES, LINES, TRANSFERS, PLACES } = window.TRANSIT_DATA;

  // Build searchable directory of all places + stations + halte
  function getSearchCatalog() {
    const items = [];
    for (const p of PLACES) {
      items.push({
        id: "place_" + p.name.toLowerCase().replace(/[^a-z0-9]+/g, "_"),
        name: p.name,
        area: p.area,
        lat: p.lat,
        lng: p.lng,
        kind: "poi",
        nodeId: null
      });
    }
    for (const key of Object.keys(NODES)) {
      const n = NODES[key];
      items.push({
        id: n.id,
        name: n.name,
        area: n.area,
        lat: n.lat,
        lng: n.lng,
        kind: n.type, // krl, tj, kai, hub
        nodeId: n.id
      });
    }
    return items;
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function getBearingLabel(lat1, lon1, lat2, lon2) {
    const y = Math.sin(((lon2 - lon1) * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180);
    const x =
      Math.cos((lat1 * Math.PI) / 180) * Math.sin((lat2 * Math.PI) / 180) -
      Math.sin((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.cos(((lon2 - lon1) * Math.PI) / 180);
    const deg = ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
    const dirs = ["Utara", "Timur Laut", "Timur", "Tenggara", "Selatan", "Barat Daya", "Barat", "Barat Laut"];
    return dirs[Math.round(deg / 45) % 8];
  }

  function isPeakHour(minutesOfDay) {
    const m = ((minutesOfDay % 1440) + 1440) % 1440;
    return (m >= 6 * 60 + 30 && m <= 9 * 60 + 30) || (m >= 16 * 60 + 30 && m <= 20 * 60);
  }

  function formatMinutes(totalMin) {
    const m = ((Math.round(totalMin) % 1440) + 1440) % 1440;
    const hh = String(Math.floor(m / 60)).padStart(2, "0");
    const mm = String(m % 60).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  function getHeadway(line, timeMin) {
    return isPeakHour(timeMin) ? line.headwayPeak : line.headwayOffPeak;
  }

  // Computes next departure time & upcoming departures from a line at `arrivalAtStopMin`
  function getDepartureSchedule(line, arrivalAtStopMin, stopOffsetMin) {
    const dayBase = Math.floor(arrivalAtStopMin / 1440) * 1440;
    const mInDay = arrivalAtStopMin - dayBase;

    // Generate daily departures at origin + stopOffsetMin
    let dep = line.firstDep + stopOffsetMin;
    const last = line.lastDep + stopOffsetMin;
    const upcoming = [];

    // Step through the day using peak/offpeak headway
    while (dep <= last) {
      if (dep >= mInDay) {
        upcoming.push(dayBase + dep);
        if (upcoming.length >= 3) break;
      }
      dep += getHeadway(line, dep);
    }

    // If past last departure today, wrap to tomorrow's first departures
    let nextDay = false;
    if (upcoming.length === 0) {
      nextDay = true;
      let tomorrowDep = line.firstDep + stopOffsetMin;
      for (let i = 0; i < 3; i++) {
        upcoming.push(dayBase + 1440 + tomorrowDep);
        tomorrowDep += getHeadway(line, tomorrowDep);
      }
    }

    const nextDep = upcoming[0];
    const waitMinutes = Math.max(0, Math.round(nextDep - arrivalAtStopMin));
    return {
      nextDep,
      waitMinutes,
      upcoming,
      nextDay,
      headway: getHeadway(line, nextDep)
    };
  }

  // Precompute line lookups: node -> [{ line, stopIndex, offsetFwd, offsetBwd }]
  const NODE_LINES = {};
  for (const key of Object.keys(NODES)) {
    NODE_LINES[key] = [];
  }
  const LINE_MAP = {};
  for (const line of LINES) {
    LINE_MAP[line.id] = line;
    let totalDur = 0;
    for (let i = 0; i < line.stops.length - 1; i++) {
      totalDur += line.stops[i].minutesToNext;
    }
    let acc = 0;
    for (let i = 0; i < line.stops.length; i++) {
      const stop = line.stops[i];
      NODE_LINES[stop.nodeId].push({
        line,
        stopIndex: i,
        offsetFwd: acc,
        offsetBwd: totalDur - acc
      });
      acc += stop.minutesToNext;
    }
  }

  // Precompute transfer adjacency
  const TRANSFER_ADJ = {};
  for (const key of Object.keys(NODES)) {
    TRANSFER_ADJ[key] = [];
  }
  for (const t of TRANSFERS) {
    TRANSFER_ADJ[t.a].push({ to: t.b, minutes: t.minutes, guide: t.guide });
    TRANSFER_ADJ[t.b].push({ to: t.a, minutes: t.minutes, guide: t.guide });
  }

  // Compute access edges from an arbitrary lat/lng to nearest transit nodes
  function buildAccessCandidates(point, maxCandidates = 6) {
    if (point.nodeId && NODES[point.nodeId]) {
      return [
        {
          nodeId: point.nodeId,
          distKm: 0,
          minutes: 0,
          mode: "direct",
          guide: `Langsung berada di ${NODES[point.nodeId].name}`
        }
      ];
    }

    const list = [];
    for (const key of Object.keys(NODES)) {
      const n = NODES[key];
      const straightKm = haversineKm(point.lat, point.lng, n.lat, n.lng);
      const roadKm = straightKm * 1.28;
      list.push({ node: n, roadKm });
    }
    list.sort((a, b) => a.roadKm - b.roadKm);

    // Ensure diversity: pick closest overall + closest KRL + closest TJ
    const picked = new Map();
    for (const item of list.slice(0, maxCandidates)) {
      picked.set(item.node.id, item);
    }
    const closestKrl = list.find((x) => x.node.type === "krl" || x.node.type === "hub");
    if (closestKrl) picked.set(closestKrl.node.id, closestKrl);
    const closestTj = list.find((x) => x.node.type === "tj" || x.node.type === "hub");
    if (closestTj) picked.set(closestTj.node.id, closestTj);

    return Array.from(picked.values()).map(({ node, roadKm }) => {
      const dir = getBearingLabel(point.lat, point.lng, node.lat, node.lng);
      if (roadKm <= 1.05) {
        const walkMin = Math.max(2, Math.round((roadKm / 4.8) * 60));
        return {
          nodeId: node.id,
          distKm: roadKm,
          minutes: walkMin,
          mode: "walk",
          guide: `Jalan kaki ${Math.round(roadKm * 1000)} m ke arah ${dir} menuju ${node.name}`
        };
      }
      // Feeder / Mikrotrans JakLingko / Ojek Online for > 1.05km
      const feederMin = Math.max(4, Math.round((roadKm / 19) * 60) + 2);
      return {
        nodeId: node.id,
        distKm: roadKm,
        minutes: feederMin,
        mode: "feeder",
        guide: `Naik Mikrotrans JakLingko / Ojek Online (${roadKm.toFixed(1)} km arah ${dir}) ke ${node.name}`
      };
    });
  }

  // Dijkstra over state space: "START", "END", "NODE:<nodeId>", "RIDE:<lineId>:<dir>:<idx>"
  function runSearch(origin, dest, startMin, options = {}) {
    const {
      preference = "fastest",
      penalizedLines = new Set(),
      linePenaltyAmount = 22,
      avoidNodeIds = new Set(),
      forbidWalkOnly = false
    } = options;

    const originAccess = buildAccessCandidates(origin);
    const destAccessList = buildAccessCandidates(dest);
    const destAccessMap = new Map(destAccessList.map((a) => [a.nodeId, a]));

    const dist = new Map(); // state -> weighted cost
    const realTime = new Map(); // state -> actual arrival time in minutes
    const prev = new Map(); // state -> { parent, edge }
    const visited = new Set();

    // Simple binary heap priority queue
    const heap = [];
    function push(cost, state) {
      heap.push({ cost, state });
      let i = heap.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (heap[p].cost <= heap[i].cost) break;
        [heap[p], heap[i]] = [heap[i], heap[p]];
        i = p;
      }
    }
    function pop() {
      const top = heap[0];
      const last = heap.pop();
      if (heap.length > 0) {
        heap[0] = last;
        let i = 0;
        while (true) {
          let s = i;
          const l = 2 * i + 1;
          const r = 2 * i + 2;
          if (l < heap.length && heap[l].cost < heap[s].cost) s = l;
          if (r < heap.length && heap[r].cost < heap[s].cost) s = r;
          if (s === i) break;
          [heap[i], heap[s]] = [heap[s], heap[i]];
          i = s;
        }
      }
      return top;
    }

    dist.set("START", 0);
    realTime.set("START", startMin);
    push(0, "START");

    function relax(fromState, toState, weightDelta, timeDelta, edgeInfo) {
      if (visited.has(toState)) return;
      const newCost = dist.get(fromState) + weightDelta;
      if (!dist.has(toState) || newCost < dist.get(toState)) {
        dist.set(toState, newCost);
        realTime.set(toState, realTime.get(fromState) + timeDelta);
        prev.set(toState, { parent: fromState, edge: edgeInfo });
        push(newCost, toState);
      }
    }

    while (heap.length > 0) {
      const { state } = pop();
      if (visited.has(state)) continue;
      visited.add(state);

      if (state === "END") break;

      const curTime = realTime.get(state);

      if (state === "START") {
        // Direct walk if origin and dest are within 1.1 km and not forbidden
        const directKm = haversineKm(origin.lat, origin.lng, dest.lat, dest.lng) * 1.25;
        if (!forbidWalkOnly && directKm <= 1.1) {
          const wMin = Math.max(2, Math.round((directKm / 4.8) * 60));
          relax("START", "END", wMin, wMin, {
            type: "walk_direct",
            distKm: directKm,
            minutes: wMin,
            guide: `Jalan kaki langsung ${Math.round(directKm * 1000)} m menuju ${dest.name}`
          });
        }

        for (const acc of originAccess) {
          if (avoidNodeIds.has(acc.nodeId)) continue;
          const penalty = acc.mode === "feeder" ? 2 : 0;
          relax("START", `NODE:${acc.nodeId}`, acc.minutes + penalty, acc.minutes, {
            type: "access_origin",
            ...acc
          });
        }
      } else if (state.startsWith("NODE:")) {
        const nodeId = state.slice(5);

        // Can exit to DEST?
        if (destAccessMap.has(nodeId)) {
          const acc = destAccessMap.get(nodeId);
          const dir = getBearingLabel(NODES[nodeId].lat, NODES[nodeId].lng, dest.lat, dest.lng);
          const guide =
            acc.minutes === 0
              ? `Tiba langsung di ${dest.name}`
              : acc.mode === "walk"
              ? `Jalan kaki ${Math.round(acc.distKm * 1000)} m ke arah ${dir} menuju ${dest.name}`
              : `Lanjutkan dengan Mikrotrans JakLingko / Ojek Online (${acc.distKm.toFixed(1)} km arah ${dir}) menuju ${dest.name}`;
          relax(state, "END", acc.minutes, acc.minutes, {
            type: "access_dest",
            nodeId,
            distKm: acc.distKm,
            minutes: acc.minutes,
            mode: acc.mode,
            guide
          });
        }

        // Can transfer to another nearby node?
        for (const tr of TRANSFER_ADJ[nodeId] || []) {
          if (avoidNodeIds.has(tr.to)) continue;
          const transferPenalty = preference === "least_transfer" ? 8 : 2;
          relax(state, `NODE:${tr.to}`, tr.minutes + transferPenalty, tr.minutes, {
            type: "transfer",
            fromNode: nodeId,
            toNode: tr.to,
            minutes: tr.minutes,
            guide: tr.guide
          });
        }

        // Can board any transit line passing through nodeId
        for (const entry of NODE_LINES[nodeId] || []) {
          const { line, stopIndex, offsetFwd, offsetBwd } = entry;

          let modeBias = 0;
          if (preference === "krl_priority" && line.mode === "TJ") modeBias = 14;
          if (preference === "tj_priority" && (line.mode === "KRL" || line.mode === "KAI")) modeBias = 14;
          if (line.id === "KAI_BANDARA" && preference !== "krl_priority") modeBias += 4;
          if (penalizedLines.has(line.id)) modeBias += linePenaltyAmount;

          const boardingPenalty = preference === "least_transfer" ? 14 : 3;

          // Forward direction (increasing stopIndex)
          if (stopIndex < line.stops.length - 1) {
            const schedFwd = getDepartureSchedule(line, curTime, offsetFwd);
            const totalWait = schedFwd.waitMinutes;
            relax(
              state,
              `RIDE:${line.id}:FWD:${stopIndex}`,
              totalWait + boardingPenalty + modeBias,
              totalWait,
              {
                type: "board",
                line,
                dir: "FWD",
                stopIndex,
                nodeId,
                sched: schedFwd
              }
            );
          }

          // Backward direction (decreasing stopIndex)
          if (stopIndex > 0) {
            const schedBwd = getDepartureSchedule(line, curTime, offsetBwd);
            const totalWait = schedBwd.waitMinutes;
            relax(
              state,
              `RIDE:${line.id}:BWD:${stopIndex}`,
              totalWait + boardingPenalty + modeBias,
              totalWait,
              {
                type: "board",
                line,
                dir: "BWD",
                stopIndex,
                nodeId,
                sched: schedBwd
              }
            );
          }
        }
      } else if (state.startsWith("RIDE:")) {
        const [, lineId, dir, idxStr] = state.split(":");
        const idx = parseInt(idxStr, 10);
        const line = LINE_MAP[lineId];
        const curNodeId = line.stops[idx].nodeId;

        // Option 1: Alight at current stop
        relax(state, `NODE:${curNodeId}`, 0.5, 0, {
          type: "alight",
          line,
          nodeId: curNodeId,
          stopIndex: idx
        });

        // Option 2: Continue to next stop on same line
        let rideBias = 1.0;
        if (penalizedLines.has(lineId)) rideBias = 1.65;
        if (preference === "tj_priority" && line.mode !== "TJ") rideBias = 1.35;

        if (dir === "FWD" && idx < line.stops.length - 1) {
          const dt = line.stops[idx].minutesToNext;
          const nextNodeId = line.stops[idx + 1].nodeId;
          if (!avoidNodeIds.has(nextNodeId)) {
            relax(state, `RIDE:${lineId}:FWD:${idx + 1}`, dt * rideBias, dt, {
              type: "ride",
              line,
              dir: "FWD",
              fromIdx: idx,
              toIdx: idx + 1,
              minutes: dt
            });
          }
        } else if (dir === "BWD" && idx > 0) {
          const dt = line.stops[idx - 1].minutesToNext;
          const nextNodeId = line.stops[idx - 1].nodeId;
          if (!avoidNodeIds.has(nextNodeId)) {
            relax(state, `RIDE:${lineId}:BWD:${idx - 1}`, dt * rideBias, dt, {
              type: "ride",
              line,
              dir: "BWD",
              fromIdx: idx,
              toIdx: idx - 1,
              minutes: dt
            });
          }
        }
      }
    }

    if (!prev.has("END")) return null;

    // Reconstruct path
    const edges = [];
    let curr = "END";
    while (curr !== "START") {
      const step = prev.get(curr);
      edges.push({ from: step.parent, to: curr, ...step.edge, arrTime: realTime.get(curr) });
      curr = step.parent;
    }
    edges.reverse();

    return buildItinerary(edges, origin, dest, startMin);
  }

  // Converts low-level graph edges into clean human-readable transit legs
  function buildItinerary(edges, origin, dest, startMin) {
    const legs = [];
    let i = 0;
    let totalFare = 0;
    let chargedKrl = false;
    let chargedTj = false;
    const usedLineIds = [];

    while (i < edges.length) {
      const e = edges[i];

      if (e.type === "walk_direct") {
        legs.push({
          kind: "walk",
          modeLabel: "Jalan Kaki Langsung",
          color: "#10B981",
          fromName: origin.name,
          toName: dest.name,
          fromCoords: [origin.lat, origin.lng],
          toCoords: [dest.lat, dest.lng],
          startTime: startMin,
          endTime: e.arrTime,
          duration: Math.round(e.arrTime - startMin),
          guide: e.guide,
          stops: []
        });
        i++;
      } else if (e.type === "access_origin") {
        const node = NODES[e.nodeId];
        if (e.minutes > 0) {
          legs.push({
            kind: e.mode === "feeder" ? "feeder" : "walk",
            modeLabel: e.mode === "feeder" ? "Akses Awal (JakLingko / Ojol)" : "Jalan Kaki ke Titik Naik",
            color: "#10B981",
            fromName: origin.name,
            toName: node.name,
            toNodeId: node.id,
            fromCoords: [origin.lat, origin.lng],
            toCoords: [node.lat, node.lng],
            startTime: startMin,
            endTime: e.arrTime,
            duration: e.minutes,
            guide: e.guide,
            tip: node.tip,
            stops: []
          });
        }
        i++;
      } else if (e.type === "transfer") {
        const nA = NODES[e.fromNode];
        const nB = NODES[e.toNode];
        legs.push({
          kind: "transfer",
          modeLabel: "Jalan Kaki Transit",
          color: "#F59E0B",
          fromName: nA.name,
          toName: nB.name,
          fromNodeId: nA.id,
          toNodeId: nB.id,
          fromCoords: [nA.lat, nA.lng],
          toCoords: [nB.lat, nB.lng],
          startTime: e.arrTime - e.minutes,
          endTime: e.arrTime,
          duration: e.minutes,
          guide: e.guide,
          tip: nB.tip,
          stops: []
        });
        i++;
      } else if (e.type === "board") {
        const line = e.line;
        const boardTime = e.sched.nextDep;
        const waitMin = e.sched.waitMinutes;
        const arrivalAtPlatform = e.arrTime - waitMin;
        const boardNode = NODES[e.nodeId];
        const terminalStop =
          e.dir === "FWD"
            ? NODES[line.stops[line.stops.length - 1].nodeId]
            : NODES[line.stops[0].nodeId];

        const stopsVisited = [
          {
            nodeId: boardNode.id,
            name: boardNode.name,
            area: boardNode.area,
            lat: boardNode.lat,
            lng: boardNode.lng,
            eta: boardTime,
            role: "Naik"
          }
        ];

        usedLineIds.push(line.id);

        if (line.mode === "KRL") {
          if (!chargedKrl) {
            totalFare += line.fare;
            chargedKrl = true;
          }
        } else if (line.mode === "KAI") {
          totalFare += line.fare;
        } else if (line.mode === "TJ") {
          if (!chargedTj) {
            totalFare += line.fare;
            chargedTj = true;
          }
        }

        i++;
        let lastTime = boardTime;
        while (i < edges.length && edges[i].type === "ride") {
          const rideEdge = edges[i];
          const stopNodeId = line.stops[rideEdge.toIdx].nodeId;
          const stopNode = NODES[stopNodeId];
          lastTime = rideEdge.arrTime;
          stopsVisited.push({
            nodeId: stopNode.id,
            name: stopNode.name,
            area: stopNode.area,
            lat: stopNode.lat,
            lng: stopNode.lng,
            eta: lastTime,
            role: "Lewat"
          });
          i++;
        }

        // Consume alight edge
        if (i < edges.length && edges[i].type === "alight") {
          i++;
        }

        stopsVisited[stopsVisited.length - 1].role = "Turun";
        const alightNode = stopsVisited[stopsVisited.length - 1];

        legs.push({
          kind: "transit",
          mode: line.mode,
          lineId: line.id,
          lineName: line.name,
          shortName: line.shortName,
          directionLabel: `Arah ${terminalStop.name.replace(/^(Stasiun|Halte TJ|Halte TransJakarta)\s+/i, "")}`,
          color: line.color,
          fromName: boardNode.name,
          toName: alightNode.name,
          fromNodeId: boardNode.id,
          toNodeId: alightNode.nodeId,
          arrivalAtStop: arrivalAtPlatform,
          departureTime: boardTime,
          endTime: lastTime,
          waitMinutes: waitMin,
          rideMinutes: Math.round(lastTime - boardTime),
          duration: Math.round(lastTime - arrivalAtPlatform),
          upcomingDepartures: e.sched.upcoming,
          headway: e.sched.headway,
          nextDay: e.sched.nextDay,
          tip: boardNode.tip,
          alightTip: NODES[alightNode.nodeId].tip,
          stops: stopsVisited
        });
      } else if (e.type === "access_dest") {
        const node = NODES[e.nodeId];
        if (e.minutes > 0) {
          legs.push({
            kind: e.mode === "feeder" ? "feeder" : "walk",
            modeLabel: e.mode === "feeder" ? "Akses Akhir (JakLingko / Ojol)" : "Jalan Kaki ke Tujuan",
            color: "#10B981",
            fromName: node.name,
            toName: dest.name,
            fromNodeId: node.id,
            fromCoords: [node.lat, node.lng],
            toCoords: [dest.lat, dest.lng],
            startTime: e.arrTime - e.minutes,
            endTime: e.arrTime,
            duration: e.minutes,
            guide: e.guide,
            stops: []
          });
        }
        i++;
      } else {
        i++;
      }
    }

    const endTime = legs.length > 0 ? legs[legs.length - 1].endTime : startMin;
    const totalDuration = Math.max(1, Math.round(endTime - startMin));
    const transitLegs = legs.filter((l) => l.kind === "transit");
    const transfersCount = Math.max(0, transitLegs.length - 1);
    const totalStops = transitLegs.reduce((acc, l) => acc + Math.max(0, l.stops.length - 1), 0);

    // Build signature to detect duplicates
    const signature = transitLegs.map((l) => `${l.lineId}:${l.fromNodeId}->${l.toNodeId}`).join("|");

    return {
      signature,
      legs,
      usedLineIds,
      startTime: startMin,
      endTime,
      totalDuration,
      transfersCount,
      totalStops,
      totalFare: totalFare || 0,
      transitLegsCount: transitLegs.length
    };
  }

  function planRoutes(origin, dest, startMin, preference = "fastest") {
    const primary = runSearch(origin, dest, startMin, { preference });
    if (!primary) return { routes: [], inefficient: null };

    const routes = [];
    const seen = new Set();

    function addRoute(r, badge, tagClass) {
      if (!r || seen.has(r.signature)) return;
      seen.add(r.signature);
      routes.push({ ...r, badge, tagClass });
    }

    addRoute(
      primary,
      preference === "least_transfer" ? "Minim Transit" : "Rekomendasi Tercepat",
      "tag-fast"
    );

    // Alternative 1: Penalize primary lines to discover a contrasting corridor/mode
    if (primary.usedLineIds.length > 0) {
      const penSet = new Set(primary.usedLineIds);
      const alt1 = runSearch(origin, dest, startMin, {
        preference,
        penalizedLines: penSet,
        linePenaltyAmount: 26
      });
      addRoute(alt1, "Rute Alternatif", "tag-balanced");
    }

    // Alternative 2: Opposite mode preference or least-transfer variant
    const altPref =
      preference === "tj_priority"
        ? "krl_priority"
        : preference === "krl_priority"
        ? "tj_priority"
        : "least_transfer";
    const alt2 = runSearch(origin, dest, startMin, { preference: altPref });
    addRoute(
      alt2,
      altPref === "least_transfer"
        ? "Minim Transit"
        : altPref === "tj_priority"
        ? "Opsi TransJakarta"
        : "Opsi KRL",
      "tag-alt"
    );

    // Alternative 3: Force TransJakarta-heavy if not yet included
    if (routes.length < 3) {
      const alt3 = runSearch(origin, dest, startMin, {
        preference: "tj_priority",
        penalizedLines: new Set(primary.usedLineIds.slice(0, 1)),
        linePenaltyAmount: 20
      });
      addRoute(alt3, "Alternatif Busway", "tag-alt");
    }

    // Sort routes nicely so fastest / preferred stays first
    routes.sort((a, b) => a.totalDuration - b.totalDuration);
    if (routes.length > 0 && preference === "fastest") {
      routes[0].badge = "Rekomendasi Tercepat";
      routes[0].tagClass = "tag-fast";
    }

    // Compute an "Inefficient Common Route" baseline for comparison
    // (simulates picking a suboptimal/roundabout transit chain or wrong mode)
    let inefficient = null;
    if (primary.usedLineIds.length > 0) {
      const penAll = new Set(primary.usedLineIds);
      const slowCandidate = runSearch(origin, dest, startMin, {
        preference: primary.legs.some((l) => l.mode === "KRL") ? "tj_priority" : "krl_priority",
        penalizedLines: penAll,
        linePenaltyAmount: 45,
        forbidWalkOnly: true
      });
      if (slowCandidate && slowCandidate.totalDuration >= routes[0].totalDuration + 8) {
        inefficient = slowCandidate;
      } else {
        // Synthesize realistic inefficient detour estimate (e.g., wrong station/backtracking + extra transfer wait)
        const altSlow = routes[routes.length - 1];
        if (altSlow && altSlow.totalDuration > routes[0].totalDuration + 6) {
          inefficient = altSlow;
        }
      }
    }

    return { routes: routes.slice(0, 3), inefficient };
  }

  return {
    getSearchCatalog,
    planRoutes,
    formatMinutes,
    isPeakHour,
    haversineKm
  };
})();
