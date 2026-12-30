import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion(
	'Cypherix.Cryptainer.Lite.18',
	(version) => [`https://www.cypherix.com/download/cryle${version}.exe`],
	{ fixed: 1 },
);
