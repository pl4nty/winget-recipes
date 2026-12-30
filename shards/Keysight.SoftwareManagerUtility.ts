import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Keysight.SoftwareManagerUtility', (version) => [
	`https://artifactoryext01.keysight.com/artifactory/kal-external/KeysightSoftwareManagerUtility/KeysightSoftwareManagerUtility-${version}-windows.exe`,
]);
