import { defineShard } from 'anthelion';
import { githubClient } from 'anthelion/config';
import { getReleaseByTag } from 'anthelion/github';
import { compareVersions } from 'anthelion/helpers';

// The repo publishes several apps, and releases of the others push AjusteHD off the first
// pages of the release list, so look up its tags by prefix.
const owner = 'hetoandrade';
const repo = 'hetoandrade.github.io';
const prefix = 'refs/tags/ajustehd-v';

export default defineShard(async () => {
	const { data: refs } = await githubClient.rest.git.listMatchingRefs({ owner, repo, ref: 'tags/ajustehd-v', per_page: 100 });
	const version = refs
		.map(({ ref }) => ref.slice(prefix.length))
		.filter((version) => /^\d+(?:\.\d+)+$/.test(version))
		.sort(compareVersions)
		.at(-1);
	if (!version) throw new Error('No AjusteHD tag found');

	const release = await getReleaseByTag({ owner, repo, tag: `ajustehd-v${version}` });
	const asset = release.assets.find((asset) => asset.name === `AjusteHD_Setup_v${version}.exe`);
	if (!asset) throw new Error(`No AjusteHD installer on ${release.tag_name}`);

	return {
		version,
		urls: () => [asset.browser_download_url],
	};
});
