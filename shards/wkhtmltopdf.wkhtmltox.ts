// Later packaging releases (0.12.6-2 and up, 0.12.6.1-*) only carry macOS/Linux builds,
// so take the newest release that has the MSVC 2015 win64 installer.
export default defineShard({
	strategy: async () => {
		const { data: releases } = await Anthelion.github.rest.repos.listReleases({
			owner: 'wkhtmltopdf',
			repo: 'packaging',
			per_page: 50,
		});
		for (const release of releases) {
			if (release.draft || release.prerelease) continue;
			const asset = release.assets.find((a) => /^wkhtmltox-.+\.msvc2015-win64\.exe$/.test(a.name));
			if (!asset) continue;
			return { version: release.tag_name.replace(/^v/, ''), data: { asset, release } };
		}
		throw new Error('No wkhtmltox msvc2015-win64 installer found in recent releases');
	},
	urls: ({ data: { asset } }) => [asset.browser_download_url],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'wkhtmltopdf',
		repo: 'packaging',
		tag: release.tag_name,
		cleanup: false,
	}),
});
