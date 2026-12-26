import { defineShard } from 'anthelion';
import { githubClient } from 'anthelion/config';

// Some releases (v1.5.0) have no quicreach.msi, so take the newest stable release that ships an MSI.
export default defineShard(async () => {
	const { data: releases } = await githubClient.rest.repos.listReleases({ owner: 'microsoft', repo: 'quicreach' });

	for (const release of releases) {
		if (release.draft || release.prerelease || !/^v\d+(?:\.\d+)+$/.test(release.tag_name)) continue;
		const assets = release.assets.filter(({ name }) => /^quicreach.*\.msi$/i.test(name));
		if (assets.length === 0) continue;

		return {
			version: release.tag_name.slice(1),
			urls: () =>
				assets.map(({ name, browser_download_url: url }) => ({
					url,
					architecture: /arm64/i.test(name) ? ('arm64' as const) : ('x64' as const),
				})),
			releaseNotes: { source: 'github', owner: 'microsoft', repo: 'quicreach', tag: release.tag_name },
		};
	}

	throw new Error('No quicreach release with an MSI found');
});
