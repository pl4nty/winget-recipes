import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'Disig.DesktopSigner',
	(version) => [
		`https://dsrv.disig.sk/download/DesktopSigner/DesktopSigner4.0/DesktopSigner${version}_x64.msi`,
	],
	{ fixed: 2 },
);
