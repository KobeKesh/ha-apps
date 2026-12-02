# Wraps the official Israel TV home helper image as a Home Assistant app.
# Upstream: https://github.com/israeltv2/israel-tv (AGPL-3.0). Nothing here changes the helper itself.
# The upstream image runs as the "node" user, but Home Assistant mounts its own /data folder owned by root,
# so the helper runs as root here to be able to keep its data there.
FROM ghcr.io/israeltv2/israel-tv-resolver:0.14.3
USER root
