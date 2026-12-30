import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('CreativeTechnology.SoundBlasterCommand', (version) => [
	`https://files.creative.com/creative/bin/apps/swureleases/win/sbcommand/release/CreativeSBCommandSetup_${version}.exe`,
]);
