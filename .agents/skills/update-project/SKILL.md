---
name: update-project
description: Update a Nuxt project and pnpm dependencies
---
# Updating a Nuxt project

Use this skill to update a Nuxt project and its dependencies so that it is up to date.


---



## Workflow

### Step 1: PNPM workspace

Check for the presence of a `pnpm-workspace.yaml` folder at the root of the project. If that is the case, it means that structure of the project will be as followed:

```
.
├── frontends
│   └── mainsite
└── node_modules
```

**IMPORTANT:**  All Nuxt projects will be therefore located under the **frontends** directory

### Step 2: Update the projects

Run the following commands below:

```Shell

# Only if PNPM is out of date

pnpm self-update
```

#### Step 2.1: Check the package.json

For each top directory ensure there is a `package.json` file.

#### Step 2.2: Run the updates

```Shell

pnpm outdated

pnpm up --latest
```
