import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'Elgato.EpocCam',
	(version) => [
		`https://edge.elgato.com/egc/windows/epoccam/EpocCam_Installer64_${version.replaceAll('.', '_')}.exe`,
	],
	{ overrides: { Architecture: 'x64' } },
);
