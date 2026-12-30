import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'Admobilize.AdMobilize.DesktopUI',
	(version) => [
		`https://storage.googleapis.com/win-installers.admobilize.com/admobilize-viewer/admobilize-desktop-ui-${version}-win32-x64%20-%20winget.msi`,
	],
	{ overrides: { Architecture: 'x64' } },
);
