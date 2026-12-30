import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'HandheldGroup.MaxGoWindows',
	(version) => [
		`https://download.handheldgroup.com/apps/MaxGoWindows/MaxGoWindowsSetupv${version}.msi`,
	],
	{ overrides: { Architecture: 'x64' } },
);
