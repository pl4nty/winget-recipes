import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion(
	'OpenLogic.OpenJDK.22.JDK',
	(version) => [
		`https://builds.openlogic.com/downloadJDK/openlogic-openjdk/${version.replace(/\.(\d+)$/, '+$1')}/openlogic-openjdk-${version.replace(/\.(\d+)$/, '+$1')}-windows-x64.msi`,
	],
	{ fixed: 1 },
);
