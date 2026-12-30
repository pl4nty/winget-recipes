import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Symmatrics.Symmatrics', (version) => [
	`https://downloads.symmatrics.com/windows/${version}/Symmatrics_${version}_x64_en-US.msi`,
]);
