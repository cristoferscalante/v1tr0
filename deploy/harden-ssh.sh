#!/usr/bin/env bash
# Endurecimiento SSH: solo llaves, sin contraseñas, fail2ban y actualizaciones automáticas.
# Seguro de re-ejecutar. NO cierra tu sesión actual. Ejecutar como root:  bash harden-ssh.sh
set -euo pipefail
[ "$(id -u)" = 0 ] || { echo "Ejecuta como root"; exit 1; }

# 1) Nunca desactivar contraseñas si no hay ninguna llave autorizada (te dejaría fuera).
llaves=0
for f in /root/.ssh/authorized_keys /home/*/.ssh/authorized_keys; do
  [ -s "$f" ] && llaves=$((llaves + $(grep -Ec '^(ssh-|ecdsa-|sk-)' "$f" || true)))
done
[ "$llaves" -gt 0 ] || { echo "ABORTO: no hay llaves SSH autorizadas. Agrega tu llave primero."; exit 1; }
echo "Llaves autorizadas encontradas: $llaves"

PUERTO=$(sshd -T 2>/dev/null | awk '/^port /{print $2; exit}'); PUERTO=${PUERTO:-22}

# 2) Config en un drop-in que gana a cloud-init (00- se lee primero).
install -d /etc/ssh/sshd_config.d
cp -a /etc/ssh/sshd_config "/etc/ssh/sshd_config.bak.$(date +%s)"
cat > /etc/ssh/sshd_config.d/00-hardening.conf <<CONF
PasswordAuthentication no
KbdInteractiveAuthentication no
ChallengeResponseAuthentication no
PubkeyAuthentication yes
PermitRootLogin prohibit-password
PermitEmptyPasswords no
MaxAuthTries 3
LoginGraceTime 20
MaxStartups 10:30:60
X11Forwarding no
AllowAgentForwarding no
AllowTcpForwarding no
ClientAliveInterval 300
ClientAliveCountMax 2
CONF
sshd -t                                   # valida antes de aplicar
systemctl reload ssh 2>/dev/null || systemctl reload sshd
echo "sshd recargado. Comprueba que entras con tu llave en OTRA terminal antes de cerrar esta."
sshd -T | grep -Ei '^(passwordauthentication|permitrootlogin|pubkeyauthentication) '

# 3) fail2ban (protege contra fuerza bruta) y parches de seguridad automáticos.
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq && apt-get install -y -qq fail2ban unattended-upgrades >/dev/null
cat > /etc/fail2ban/jail.d/sshd.local <<CONF
[sshd]
enabled = true
port = ${PUERTO}
maxretry = 4
findtime = 10m
bantime = 1h
ignoreip = 127.0.0.1/8 ::1
CONF
systemctl enable --now fail2ban >/dev/null && systemctl restart fail2ban
dpkg-reconfigure -f noninteractive unattended-upgrades >/dev/null 2>&1 || true

# 4) Informe: lo que queda expuesto a Internet (revísalo; no se cambia nada aquí).
echo; echo "== Puertos en escucha pública =="; ss -tlnH | awk '$4 !~ /^(127\.|\[::1\])/ {print $4}' | sort -u
echo; echo "== Estado fail2ban =="; fail2ban-client status sshd | sed -n 1,8p
