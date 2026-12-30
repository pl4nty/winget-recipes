import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'RyanGregg.GCFScape',
	(version) => [`https://files.gamebanana.com/tools/gcfscape_v${version.replaceAll('.', '')}.exe`],
	{ overrides: { Architecture: 'x64' } },
);
