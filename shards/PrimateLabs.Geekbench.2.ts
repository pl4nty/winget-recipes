import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'PrimateLabs.Geekbench.2',
	(version) => [`https://cdn.geekbench.com/Geekbench-${version}-WindowsSetup.exe`],
	{ fixed: 1 },
);
