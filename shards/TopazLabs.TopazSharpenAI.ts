import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('TopazLabs.TopazSharpenAI', (version) => [
	`https://downloads.topazlabs.com/deploy/TopazSharpenAI/${version}/TopazSharpenAI-${version}-windows-x64-Full-Installer.exe`,
]);
