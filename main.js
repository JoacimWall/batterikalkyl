import { dotnet } from './_framework/dotnet.js';

// Swedish only: the culture decides which ICU data is downloaded. Satellite resources (the Swedish texts of
// SolarTrack.Core) are not fetched on demand outside Blazor, so all of them are loaded at start; the build keeps
// only the Swedish one (KeepSwedishSatelliteOnly in the project file).
const { runMain } = await dotnet
    .withApplicationCulture('sv-SE')
    .withConfig({ loadAllSatelliteResources: true })
    .create();
// runMain, not run: run() exits the runtime when Main returns, which would stop the app.
await runMain();
document.getElementById('splash')?.remove();
