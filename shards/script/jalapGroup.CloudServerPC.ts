import { defineShard } from 'anthelion';
import { getLatestReleaseFromRedirect } from 'anthelion/github';

export default defineShard(async () => {
	const { version, rawTag } = await getLatestReleaseFromRedirect({ owner: 'AdfreeHaven', repo: 'cloudserverpc' });

	return {
		version: version.split('.').length < 3 ? `${version}.0` : version,
		urls: () => [`https://github.com/AdfreeHaven/cloudserverpc/releases/download/${rawTag}/CloudServerPC.exe`],
	};
});
