import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('CavemanSoft.CaveButler', (version) => [
	`https://cavemansoft.com/CaveButler/releases/${version}/CaveButler-${version}-setup.exe`,
]);
