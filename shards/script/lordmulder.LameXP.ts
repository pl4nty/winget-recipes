import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';
import { match } from 'anthelion/helpers';

// Tags are Release_<major><minor> (Release_421 is 4.21); the installer name carries a date and build number.
export default defineShard(async () => {
	const release = await getLatestRelease({
		owner: 'lordmulder',
		repo: 'LameXP',
		useLatestEndpoint: true,
		assetRegex: '^LameXP\\.\\d+-\\d+-\\d+\\.Release-Static\\.Build-\\d+\\.exe$',
	});
	const {
		captures: { major, minor },
	} = match(release.rawTag, /^Release_(?<major>\d)(?<minor>\d+)$/, `Unexpected LameXP tag ${release.rawTag}`);

	return {
		version: `${major}.${minor}`,
		urls: () => release.urls(),
	};
});
