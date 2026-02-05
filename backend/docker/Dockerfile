FROM debian:bookworm-slim

RUN apt-get update && apt-get install -y \
    curl \
    build-essential \
    default-jdk \
    python3 \
    time \
    nlohmann-json3-dev \
    && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y nodejs \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

RUN useradd -m runner
USER runner
WORKDIR /home/runner