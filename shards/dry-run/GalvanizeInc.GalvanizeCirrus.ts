import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion(
	'GalvanizeInc.GalvanizeCirrus',
	(version) => [
		`https://gitlab.galvanize.com/api/v4/projects/4178/packages/generic/cirrus-sdk-releases/v${version}/Cirrus-Windows-Installer.exe`,
	],
	{ overrides: { Architecture: 'x64' } },
);
