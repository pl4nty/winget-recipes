import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion(
	'Cypherix.Cryptainer.Personal.18',
	(version) => [
		`https://www.cypherix.com/download/cryptv${version.split('.').slice(0, 2).join('.')}/cryptainerpe${version}.exe`,
	],
	{ fixed: 1 },
);
