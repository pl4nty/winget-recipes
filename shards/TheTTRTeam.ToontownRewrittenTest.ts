import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion('TheTTRTeam.ToontownRewrittenTest', (version) => [
	`https://cdn.toontownrewritten.com/launcher/windows/TTRTestInstaller-v${version.replace(/\.0$/, '')}.exe`,
]);
