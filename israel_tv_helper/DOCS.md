# Israel TV home helper

Runs the home helper of the [Israel TV](https://github.com/israeltv2/israel-tv) Stremio addon on Home Assistant,
so Keshet 12 (Mako) shows play in Stremio.

## Use

1. Install the main addon in Stremio: `https://israel-tv.israeltv2.workers.dev/manifest.json`
2. Start this app.
3. In the Stremio app (not Stremio in a web browser), add the helper link:
   `http://<Home Assistant IP>:7701/manifest.json`

The helper answers on the home network only. Its data is kept in this app's data folder and is included in
Home Assistant backups.

## Update

The version follows the upstream image tag. A new version appears here as an update.
