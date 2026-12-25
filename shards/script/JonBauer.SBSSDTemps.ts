import { defineShard } from 'anthelion';
import { getLatestRelease } from 'anthelion/github';

// Newer releases use SB_SSD_Temps_v1.51 tags. The vendor and winget-pkgs write file version 1.33 as 1.3.3.
export default defineShard(async () => {
	const release = await getLatestRelease({
		owner: 'ShrimpBrime',
		repo: 'SB-SSD-Temps-Releases',
		tagRegex: '^SB_SSD_Temps_[vV]',
		sortByVersion: true,
		kind: 'all',
		assetRegex: '^SB_SSD_Temps.*\\.(?:exe|zip)$',
	});

	return {
		version: release.version.replace(/^(\d+)\.(\d)(\d)$/, '$1.$2.$3'),
		urls: () => release.urls(),
	};
});
