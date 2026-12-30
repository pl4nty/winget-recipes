import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion(
	'ej-technologies.exe4j.9',
	(version) => [
		`https://download.ej-technologies.com/exe4j/exe4j_windows-x64_${version.replaceAll('.', '_')}.exe`,
		`https://download.ej-technologies.com/exe4j/exe4j_windows-arm64_${version.replaceAll('.', '_')}.exe`,
	],
	{ fixed: 1 },
);
