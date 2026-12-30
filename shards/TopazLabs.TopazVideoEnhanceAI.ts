import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('TopazLabs.TopazVideoEnhanceAI', (version) => [
	`https://downloads.topazlabs.com/deploy/TopazVideoEnhanceAI/${version}/TopazVideoEnhanceAI-${version}-windows-x64-Full-Installer.exe`,
]);
