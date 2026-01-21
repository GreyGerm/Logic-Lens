FROM debian:bookworm-slim

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    nodejs \
    g++ \
    default-jdk-headless \
    && apt-get clean && rm -rf /var/lib/apt/lists/*
    
RUN useradd -m runner
USER runner
WORKDIR /home/runner

CMD [ "bash" ]