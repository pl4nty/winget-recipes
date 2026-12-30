import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion(
	'OpenLogic.OpenJDK.22.JRE',
	(version) => [
		`https://builds.openlogic.com/downloadJDK/openlogic-openjdk-jre/${version.replace(/\.(\d+)$/, '+$1')}/openlogic-openjdk-jre-${version.replace(/\.(\d+)$/, '+$1')}-windows-x64.msi`,
	],
	{ fixed: 1 },
);
