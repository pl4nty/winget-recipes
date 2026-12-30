import { nextVersion } from '../../scripts/shards-lib/nextVersion';

export default nextVersion(
	'WonderIdea.MangoCharacterMaker',
	(version) => [`https://online.mangoanimate.com/software/Mango%20CM-${version}-64-setup.exe`],
	{ overrides: { Architecture: 'x64' } },
);
