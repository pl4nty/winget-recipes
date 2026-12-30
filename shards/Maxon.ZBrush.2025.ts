import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'Maxon.ZBrush.2025',
	(version) => [
		`https://mx-app-blob-prod.maxon.net/mx-package-production/installer/windows/maxon/zbrush/releases/${version}/ZBrush_${version}_Installer.exe`,
	],
	{ fixed: 1 },
);
