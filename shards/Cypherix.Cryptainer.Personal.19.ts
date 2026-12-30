import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'Cypherix.Cryptainer.Personal.19',
	(version) => [`https://www.cypherix.com/download/cryptv${version}/cryptainerpe${version}.exe`],
	{ fixed: 1 },
);
