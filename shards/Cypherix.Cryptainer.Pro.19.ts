import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'Cypherix.Cryptainer.Pro.19',
	(version) => [`https://www.cypherix.com/download/cryptv${version}/cryptainer${version}.exe`],
	{ fixed: 1 },
);
