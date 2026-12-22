// Game files are served by the Cloudflare Worker, including its trailing slash
// and the `games/` path. GitHub Pages builds may override this from Actions variables.
const isLocalGameHost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
window.AGU_GAME_BASE_URL = isLocalGameHost
    ? `${window.location.origin}/games/`
    : 'https://history.mathandscience.workers.dev/games/';
