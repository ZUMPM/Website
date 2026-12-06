import React, { useMemo } from "react";
import { Chart } from "@tanstack/charts/react/tooltip";
import { defineChart, areaX, text, dot, link } from "@tanstack/charts";
import { tooltip } from "@tanstack/charts/tooltip";
import { geoShape } from "@tanstack/charts/geo";
import { forceLayout } from "@tanstack/charts/network/force";
import { densityContour } from "@tanstack/charts/spatial/density";
import { hexbin } from "@tanstack/charts/spatial/hexbin";
import { pie, polar, radialArc } from "@tanstack/charts/polar";
import { scaleLinear, scaleThreshold } from "d3-scale";
import { geoGraticule10, geoOrthographic } from "d3-geo";
import { feature } from "topojson-client";
import worldAtlas from "world-atlas/countries-110m.json";

/*
 * Chart definitions follow the public TanStack Charts examples used by the
 * shadcn.io chart references: funnel, gauge, tooltip, force network,
 * orthographic globe, hexbin and density contours.
 * All data below is synthetic and explicitly labelled as illustrative.
 */

const chartTooltip = tooltip;
const palette = {
  ink: "#233027",
  green: "#6f8b68",
  greenDark: "#466747",
  greenLight: "#cbd9c6",
  blue: "#829eae",
  amber: "#c6a36b",
  pale: "#e9eee8",
  red: "#b77d70"
};

function makeFunnelDefinition() {
  const stages = [
    { id: "request", label: "Requested action", value: 100 },
    { id: "identity", label: "Identity resolved", value: 76 },
    { id: "policy", label: "Policy evaluated", value: 48 },
    { id: "approval", label: "Approved or held", value: 28 }
  ];
  const maximum = Math.max(...stages.map((stage) => stage.value));
  const inset = 0.035;
  const points = stages.flatMap((stage, index) => {
    const next = stages[index + 1]?.value ?? stage.value * 0.78;
    return [
      { ...stage, boundary: "start", y: index + inset, x1: -stage.value / 2, x2: stage.value / 2 },
      { ...stage, boundary: "end", y: index + 1 - inset, x1: -next / 2, x2: next / 2 }
    ];
  });
  const labels = stages.map((stage, index) => ({
    ...stage, x: maximum * 0.55, y: index + 0.5,
    text: stage.label + " · " + stage.value + "%"
  }));
  return defineChart({
    marks: [
      areaX(points, {
        id: "control-funnel",
        x1: "x1", x2: "x2", y: "y", z: "id", color: "id",
        key: (point) => point.id + ":" + point.boundary,
        fillOpacity: 1
      }),
      text(labels, {
        id: "control-funnel-labels", x: "x", y: "y", text: "text",
        key: "id", anchor: "start", fontSize: 11, fontWeight: 600
      })
    ],
    scales: {
      x: { scale: scaleLinear().domain([-55, 75]), axis: false },
      y: { scale: scaleLinear().domain([stages.length, 0]), axis: false }
    },
    color: {
      domain: stages.map((stage) => stage.id),
      range: [palette.blue, "#91a98b", "#b1c09b", "#d5c29b"]
    },
    margin: 12
  }, {
    keyboard: true,
    tooltip: {
      use: chartTooltip,
      format: ({ datum }) => datum.label + " · " + datum.value + "% of initial request volume"
    }
  });
}

function makeGaugeDefinition() {
  const value = 72;
  const segments = [
    { id: "covered", label: "Controls represented", value },
    { id: "remaining", label: "Needs validation", value: 100 - value }
  ];
  const arcs = pie(segments, {
    value: "value",
    startAngle: -Math.PI * 0.78,
    endAngle: Math.PI * 0.78
  });
  return defineChart({
    marks: [
      polar({
        inset: 0,
        radiusRatio: 0.82,
        marks: [
          radialArc(arcs, {
            id: "control-gauge",
            key: "id",
            innerRadius: ({ radius }) => radius * 0.72,
            color: "id"
          })
        ],
        scales: { angle: null, radius: null }
      })
    ],
    scales: { x: null, y: null },
    color: {
      domain: ["covered", "remaining"],
      range: [palette.greenDark, "#e7ece6"]
    },
    margin: 0
  }, {
    keyboard: true,
    tooltip: {
      use: chartTooltip,
      format: ({ datum }) => datum.label + " · " + datum.value + "%"
    }
  });
}

function makeNetworkDefinition() {
  const nodes = [
    { id: "Agent", group: "Agent" },
    { id: "Model", group: "Model" },
    { id: "Orchestrator", group: "Agent" },
    { id: "Tool API", group: "Tool" },
    { id: "Customer data", group: "Data" },
    { id: "Identity", group: "Control" },
    { id: "Audit record", group: "Control" },
    { id: "Business app", group: "Service" },
    { id: "External service", group: "Service" }
  ];
  const links = [
    { source: "Agent", target: "Model", value: 4 },
    { source: "Agent", target: "Orchestrator", value: 3 },
    { source: "Orchestrator", target: "Tool API", value: 4 },
    { source: "Tool API", target: "Customer data", value: 5 },
    { source: "Orchestrator", target: "Identity", value: 2 },
    { source: "Identity", target: "Audit record", value: 2 },
    { source: "Tool API", target: "Business app", value: 3 },
    { source: "Business app", target: "External service", value: 2 },
    { source: "Agent", target: "Audit record", value: 1 }
  ];
  const graph = forceLayout(nodes, links, {
    nodeKey: "id",
    source: "source",
    target: "target",
    iterations: 240,
    domainPadding: 0.22,
    forces: [
      { type: "link", distance: (datum) => 62 - Math.min(datum.value, 5) * 3, strength: 0.32 },
      { type: "manyBody", strength: -185 },
      { type: "center", x: 0, y: 0 },
      { type: "collide", radius: 18, strength: 0.9 },
      { type: "x", x: 0, strength: 0.025 },
      { type: "y", y: 0, strength: 0.025 }
    ]
  });
  return defineChart({
    marks: [
      link(graph.links, {
        id: "dependency-links", x1: "x1", y1: "y1", x2: "x2", y2: "y2",
        key: ({ source, target }) => source + "->" + target,
        stroke: "#b9c4b9", strokeOpacity: 0.8, strokeWidth: 1.6
      }),
      dot(graph.nodes, {
        id: "dependency-nodes", x: "x", y: "y", color: "group",
        key: "id", r: 7, stroke: "#ffffff", strokeWidth: 1.5
      }),
      text(graph.nodes, {
        id: "dependency-labels", x: "x", y: "y", text: "id",
        key: "id", dy: -12, fontSize: 10, fontWeight: 600
      })
    ],
    scales: {
      x: { scale: scaleLinear().domain(graph.xDomain) },
      y: { scale: scaleLinear().domain(graph.yDomain) }
    },
    guides: false,
    color: {
      domain: ["Agent", "Model", "Tool", "Data", "Control", "Service"],
      range: [palette.greenDark, palette.blue, palette.amber, "#93a58e", "#59785b", "#a4aeb2"]
    },
    margin: 12
  }, {
    keyboard: true,
    tooltip: {
      use: chartTooltip,
      format: ({ datum }) => ("group" in datum)
        ? datum.id + " · " + datum.group
        : datum.source + " → " + datum.target
    }
  });
}

const worldCountries = feature(worldAtlas, worldAtlas.objects.countries).features;
const worldGraticule = geoGraticule10();
const worldSphere = { type: "Sphere" };
const regionMarkers = [
  { type: "Feature", properties: { name: "North America" }, geometry: { type: "Point", coordinates: [-100, 39] } },
  { type: "Feature", properties: { name: "Europe" }, geometry: { type: "Point", coordinates: [12, 50] } },
  { type: "Feature", properties: { name: "Asia-Pacific" }, geometry: { type: "Point", coordinates: [120, 24] } },
  { type: "Feature", properties: { name: "South America" }, geometry: { type: "Point", coordinates: [-58, -14] } },
  { type: "Feature", properties: { name: "Australia" }, geometry: { type: "Point", coordinates: [134, -25] } }
];

function makeGlobeDefinition() {
  const projection = {
    type: () => geoOrthographic().rotate([0, -25, 0]),
    fit: "sphere"
  };
  return defineChart({
    marks: [
      geoShape([worldSphere], {
        id: "globe-sphere", projection, fill: "#f0f4ef",
        stroke: "#cbd7ca", strokeWidth: 1
      }),
      geoShape([worldGraticule], {
        id: "globe-graticule", projection, fill: "none",
        stroke: "#d6e0d6", strokeOpacity: 0.85, strokeWidth: 0.6
      }),
      geoShape(worldCountries, {
        id: "globe-land", projection, fill: "#a9bea6",
        fillOpacity: 0.88, stroke: "#f8faf7", strokeWidth: 0.45
      }),
      geoShape(regionMarkers, {
        id: "globe-regions", projection, key: (datum) => datum.properties.name,
        fill: "#426e4a", stroke: "#ffffff", strokeWidth: 1.2, r: 4.5
      })
    ],
    scales: { x: null, y: null },
    margin: 10
  }, {
    keyboard: true,
    tooltip: {
      use: chartTooltip,
      format: ({ datum }) => datum.properties?.name || "Example region"
    }
  });
}

const densityPoints = Array.from({ length: 180 }, (_, index) => {
  const angle = index * 2.399963229728653;
  const cluster = index % 3;
  const centerX = [28, 57, 76][cluster];
  const centerY = [34, 70, 43][cluster];
  const radius = 4 + (index % 17) * 0.85;
  return {
    x: Math.max(4, Math.min(96, centerX + Math.cos(angle) * radius)),
    y: Math.max(4, Math.min(96, centerY + Math.sin(angle) * radius * 0.72)),
    stage: ["Prompt", "Tool", "Data"][cluster]
  };
});

function makeDensityDefinition() {
  return defineChart({
    marks: [
      densityContour(densityPoints, {
        x: "x", y: "y", bandwidth: 13,
        thresholds: [0.0005, 0.001, 0.0015, 0.002, 0.0025],
        fill: "#76936f", fillOpacity: 0.2,
        stroke: "#547653", strokeWidth: 1
      }),
      dot(densityPoints, {
        x: "x", y: "y", key: (datum) => datum.x + ":" + datum.y,
        fill: "#496f4c", fillOpacity: 0.38, r: 2
      })
    ],
    scales: {
      x: { scale: scaleLinear().domain([0, 100]), axis: { label: "Workflow stage" }, grid: true },
      y: { scale: scaleLinear().domain([0, 100]), axis: { label: "Action sensitivity" }, grid: true }
    },
    margin: { top: 14, right: 14, bottom: 34, left: 42 }
  }, {
    keyboard: true,
    tooltip: {
      use: chartTooltip,
      format: ({ datum }) => datum.stage + " · illustrative sample"
    }
  });
}

const hexPoints = Array.from({ length: 220 }, (_, index) => {
  const a = index * 2.399963229728653;
  const group = index % 4;
  const centers = [[22,28],[50,68],[76,42],[68,82]];
  const c = centers[group];
  const r = 4 + (index % 13) * 0.9;
  return {
    x: Math.max(3, Math.min(97, c[0] + Math.cos(a) * r)),
    y: Math.max(3, Math.min(97, c[1] + Math.sin(a) * r)),
    surface: ["Prompt","Tool","Data","Identity"][group]
  };
});

function makeHexbinDefinition() {
  return defineChart({
    marks: [
      hexbin(hexPoints, {
        x: "x", y: "y", binWidth: 10, color: "count",
        r: 9, stroke: "#ffffff", strokeWidth: 0.8
      })
    ],
    scales: {
      x: { scale: scaleLinear().domain([0, 100]), axis: { label: "Execution frequency" }, grid: true },
      y: { scale: scaleLinear().domain([0, 100]), axis: { label: "Resource sensitivity" }, grid: true }
    },
    color: {
      scale: scaleThreshold,
      domain: [2, 5, 9, 14],
      range: ["#e6ede4", "#c2d2bd", "#91ad8a", "#63845f", "#365b3e"]
    },
    margin: { top: 14, right: 14, bottom: 34, left: 42 }
  }, {
    keyboard: true,
    tooltip: {
      use: chartTooltip,
      format: ({ datum }) => "Exposure bin · " + datum.count + " synthetic samples"
    }
  });
}

export function FunnelChart() {
  const definition = useMemo(makeFunnelDefinition, []);
  return <Chart ariaLabel="Illustrative policy evaluation funnel" definition={definition} height={270}/>;
}

export function GaugeChart() {
  const definition = useMemo(makeGaugeDefinition, []);
  return <Chart ariaLabel="Illustrative control coverage gauge" definition={definition} height={270}/>;
}

export function NetworkChart() {
  const definition = useMemo(makeNetworkDefinition, []);
  return <Chart ariaLabel="Force-directed network of an example agent system" definition={definition} height={340}/>;
}

export function GlobeChart() {
  const definition = useMemo(makeGlobeDefinition, []);
  return <Chart ariaLabel="Orthographic globe with illustrative regional markers" definition={definition} height={340}/>;
}

export function DensityChart() {
  const definition = useMemo(makeDensityDefinition, []);
  return <Chart ariaLabel="Illustrative density contour of AI workflow exposure" definition={definition} height={300}/>;
}

export function HexbinChart() {
  const definition = useMemo(makeHexbinDefinition, []);
  return <Chart ariaLabel="Illustrative hexagonal bin map of action exposure" definition={definition} height={300}/>;
}
