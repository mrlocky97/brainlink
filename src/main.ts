import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { sampleBoard } from './app/core/data/sample-board';
import { buildGraph } from './app/core/algorithms/graph-builder';
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

const graph = buildGraph(sampleBoard);

console.log("graph", graph);
