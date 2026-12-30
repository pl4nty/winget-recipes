import { nextVersion } from '../scripts/shards-lib/nextVersion';

export default nextVersion(
	'PaprikaApp.Paprika.3',
	(version) => [`https://www.paprikaapp.com/downloads/windows/${version}/PaprikaSetup.msi`],
	{ fixed: 1 },
);
