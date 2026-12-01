import { defineShard } from 'anthelion';
import { getLatestReleaseFromRedirect } from 'anthelion/github';

export default defineShard(async () => {
	const { version, rawTag } = await getLatestReleaseFromRedirect({ owner: 'KatKoyn', repo: 'katkoyn-client' });
	const base = `https://github.com/KatKoyn/katkoyn-client/releases/download/${rawTag}`;

	return {
		version: version.replace(/^(\d+\.\d+)\.0$/, '$1'),
		urls: () => [`${base}/KatKoyn-Wallet-x86_64-win.zip`, `${base}/KatKoyn-Wallet-i686-win.zip`],
	};
});
