# Alkemi Subgraph

> The Graph subgraph that indexes Alkemi Earn contract events into a GraphQL API. AssemblyScript · GraphQL.

<p>
<img src="https://img.shields.io/badge/The_Graph-6747ED?style=flat-square&logo=thegraph&logoColor=white" alt="The Graph" />
<img src="https://img.shields.io/badge/GraphQL-E10098?style=flat-square&logo=graphql&logoColor=white" alt="GraphQL" />
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
</p>

An early subgraph modelling Alkemi Earn contract events, so the UI and analytics can query protocol data over GraphQL instead of RPC calls.

## How it works

- `alkemi-test/schema.graphql` defines the entity model.
- `alkemi-test/subgraph.yaml` sets up the data sources and event handlers, and `src/` holds the mappings.

## Stack

The Graph, GraphQL, TypeScript

## Running locally

```bash
cd alkemi-test
npm install
npx graph codegen && npx graph build
```

## Credits

Built at Alkemi by Nuno Cervaens (2021).

---
<sub>Part of <a href="https://github.com/warbuxx87">Ryan Breen's</a> work · <a href="https://www.linkedin.com/in/breen-ryan/">LinkedIn</a></sub>
