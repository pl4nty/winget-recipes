import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion(
	'CornellLabOfOrnithology.RavenPro',
	(version) => [
		`https://updates.ravensoundsoftware.com/updates/raven_pro_1.6_update/downloads/RavenPro-${version}-windows-installer.exe`,
	],
	{ fixed: 2 },
);
