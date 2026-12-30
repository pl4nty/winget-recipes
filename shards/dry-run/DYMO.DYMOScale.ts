import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion('DYMO.DYMOScale', (version) => [
	`https://download.dymo.com/dymo/Software/Scale/Win/DYMOScale_Setup${version}.exe`,
]);
