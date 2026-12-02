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

## Away from home (Cloudflare Tunnel)

To use one link at home and away, run a Cloudflare Tunnel (for example the Cloudflared app) that points a hostname
of your own domain at `http://4b1320af-israel-tv-helper:7703`, the helper's tunnel door, and set:

| Option | Value |
| --- | --- |
| `tunnel_url` | The tunnel's public address, e.g. `https://tv.example.com` |
| `tunnel_token` | A secret of 32 or more letters and digits; it becomes part of the link |
| `home_lan_url` | The helper's home-network address, e.g. `http://192.168.1.3:7701`, so the link also plays everything at home |

The Stremio link is then `<tunnel_url>/<tunnel_token>/manifest.json`. Install it instead of the home-network link,
and keep it private. Away from home only the short play list passes through the tunnel; the video comes straight
from Keshet 12's servers. Clear `tunnel_url` or `tunnel_token` to turn the tunnel door off.

## Update

The version follows the upstream image tag. A new version appears here as an update.
