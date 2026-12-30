import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion(
	'Cypherix.Cryptainer.Pro.18',
	(version) => [
		`https://www.cypherix.com/download/cryptv${version.split('.').slice(0, 2).join('.')}/cryptainer${version}.exe`,
	],
	{ fixed: 1 },
);
