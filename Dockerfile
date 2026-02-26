FROM ubuntu:22.04

RUN apt-get update && apt-get install -y \
    squid \
    apache2-utils \
    && rm -rf /var/lib/apt/lists/*

# Copia a configuração customizada
COPY squid.conf /etc/squid/squid.conf

# Script de inicialização
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 3128

ENTRYPOINT ["/entrypoint.sh"]
