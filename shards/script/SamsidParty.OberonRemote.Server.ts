import { defineShard } from 'anthelion';
import { getLatestReleaseFromRedirect } from 'anthelion/github';

export default defineShard(async () => {
	const { version, rawTag } = await getLatestReleaseFromRedirect({ owner: 'SamsidParty', repo: 'OberonRemote' });

	return {
		version: version.replace(/^(\d+\.\d+)\.0$/, '$1'),
		urls: () => [`https://github.com/SamsidParty/OberonRemote/releases/download/${rawTag}/Oberon.Remote.Windows.zip`],
	};
});
