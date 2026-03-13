# Semantic Release Plugins
![](https://img.shields.io/gitlab/pipeline-status/engineering-with-ai/tooling-semantic-release-plugins?branch=main&logo=gitlab)

This repository contains a collection of plugins for

- mlflow (tags, not builds)
- harbor
- fdroid
- sonatype nexus

All of these plugins have a publish functions that just tags the release (except for harbor). It does NOT build the release. The build process is done by the CI/CD pipeline.

## MLflow

Requires `MLFLOW_TRACKING_URI` to be set in the environment. Here is an example .releaserc.yml

```yaml
branches:
  - main
plugins:
  - - semantic-release-mlflow
    - model: test-model
    - internalModelVersion: 1
```

## Harbor

## F-Droid

## Sonatype Nexus


