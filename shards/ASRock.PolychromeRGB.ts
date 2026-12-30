import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('ASRock.PolychromeRGB', (version) => [
	`https://download.asrock.com/Utility/RGB/PolychromeRGB(v${version}).zip`,
]);
