import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'Arm.WindowsPerf.Beta',
	(version) => [
		`https://developer.arm.com/-/cdn-downloads/permalink/WindowsPerf/Installer/windowsperf-beta-${version}.msi`,
	],
	{ overrides: { Architecture: 'arm64' } },
);
