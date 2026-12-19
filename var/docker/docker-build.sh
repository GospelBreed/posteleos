#!/bin/bash

set -o xtrace

docker rmi localhost/posteleos || true
docker build --target dist -t localhost/posteleos -f Dockerfile.dev .
docker build --target devcontainer -t localhost/posteleos-devcontainer -f Dockerfile.dev .
