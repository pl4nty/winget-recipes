import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Swarmfile.Desktop', (version) => [
	`https://releases.swarmfile.com/v${version}/Swarmfile-${version}-amd64.exe`,
	`https://releases.swarmfile.com/v${version}/Swarmfile-${version}-arm64.exe`,
]);
