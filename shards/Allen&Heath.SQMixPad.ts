import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Allen&Heath.SQMixPad', (version) => [
	`https://www.allen-heath.com/content/uploads/2023/05/SQ-MixPad-${version}-Installer.zip`,
]);
