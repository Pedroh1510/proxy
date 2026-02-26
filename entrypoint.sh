#!/bin/bash
set -e

PROXY_USER="${PROXY_USER:-usuario}"
PROXY_PASS="${PROXY_PASS:-senha123}"

echo ">>> Criando usuário: $PROXY_USER"
htpasswd -bc /etc/squid/passwords "$PROXY_USER" "$PROXY_PASS"

echo ">>> Iniciando Squid..."
squid -N -d 1
