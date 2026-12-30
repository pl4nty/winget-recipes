import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('Lianja.LianjaAppBuilder', (version) => [
	`https://lianja-downloads.s3-eu-west-1.amazonaws.com/downloadroot/Windows/LianjaPlatform-${version}-windows-installer.exe`,
]);
