import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'RyanGregg.VTFEdit',
	(version) => [`https://files.gamebanana.com/tools/vtfedit_v${version.replaceAll('.', '')}.exe`],
	{ overrides: { Architecture: 'x64' } },
);
