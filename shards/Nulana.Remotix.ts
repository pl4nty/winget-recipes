import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Nulana.Remotix', (version) => [
	`https://downloads.remotix.com/rx-win/Remotix-${version}-11749-installer.exe`,
]);
