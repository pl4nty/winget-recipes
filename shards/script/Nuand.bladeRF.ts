import { defineShard } from 'anthelion';
import { githubClient } from 'anthelion/config';
import { match } from 'anthelion/helpers';

const owner = 'Nuand';
const repo = 'bladeRF';

// Releases are tagged by date (2025.10), but winget-pkgs uses the bladeRF-cli version, which only
// the release notes name ("- bladeRF-cli v1.10.0").
export default defineShard(async () => {
	const { data: release } = await githubClient.rest.repos.getLatestRelease({ owner, repo });
	const { groups } = match(release.body, /bladeRF-cli v(\d+(?:\.\d+)+)/, 'No bladeRF-cli version in the release notes');
	const asset = release.assets.find(({ name }) => /^bladeRF-win-installer-.+\.exe$/.test(name));
	if (!asset) throw new Error(`No Windows installer in release ${release.tag_name}`);

	return {
		version: groups[0],
		urls: () => [{ url: asset.browser_download_url, architecture: 'x64' as const }],
		releaseNotes: { source: 'github', owner, repo, tag: release.tag_name, cleanup: false },
	};
});
