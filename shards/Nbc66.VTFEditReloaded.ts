import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'Nbc66.VTFEditReloaded',
	(version) => [`https://cdn.nbc66.dev/VTFEditReloaded_v${version.replace(/\.0+$/, '')}/setup.exe`],
	{ overrides: { Architecture: 'x64' } },
);
