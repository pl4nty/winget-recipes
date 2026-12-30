import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Emulationstation.Emulationstation', (version) => [
	`https://emulationstation.org/downloads/releases/${version}/emulationstation_${version}_win32.exe`,
]);
