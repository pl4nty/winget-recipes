import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('TopazLabs.TopazDeNoiseAI', (version) => [
	`https://downloads.topazlabs.com/deploy/TopazDeNoiseAI/${version}/TopazDeNoiseAI-${version}-windows-x64-Full-Installer.exe`,
]);
