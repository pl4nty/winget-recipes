import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

// The download link is unversioned; its filename in content-disposition carries the version.
export default defineShard(async () => {
	const url = 'https://dm.syncplify.com/ss-win-cli';
	const response = await fetch(url, { method: 'HEAD' });
	const {
		groups: [version],
	} = match(response.headers.get('content-disposition') ?? '', /filename="?ss-setup-win-x64-cli-(\d+(?:\.\d+)+)\.zip/i, 'No Syncplify Server version found');

	return {
		version,
		urls: () => [url],
		releaseNotes: { releaseNotesUrl: `https://blog.syncplify.com/p/syncplify-server-v${version.replaceAll('.', '')}-released` },
		replace: true,
	};
});
