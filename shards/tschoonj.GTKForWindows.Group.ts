const owner = 'tschoonj';
const repo = 'GTK-for-Windows-Runtime-Environment-Installer';

// Releases are tagged by date (2022-01-04) and the newest ones only ship GTK3, so take the newest
// release that has a runtime of this GTK series and read the GTK version from the asset name
// (gtk3-runtime-3.24.31-2022-01-04-ts-win64.exe).
function gtkRuntime(series: 'gtk2' | 'gtk3') {
	const assetRegex = new RegExp(`^${series}-runtime-(\\d+(?:\\.\\d+)+)-.*-win64\\.exe$`);

	return defineShard({
		strategy: async () => {
			const { data: releases } = await Anthelion.github.rest.repos.listReleases({
				owner,
				repo,
				per_page: 50,
			});
			const release = releases.find(
				(release) =>
					!release.draft &&
					!release.prerelease &&
					release.assets.some((asset) => assetRegex.test(asset.name)),
			);
			if (!release) throw new Error(`No release with a ${series} runtime installer found`);

			const asset = release.assets.find((asset) => assetRegex.test(asset.name))!;
			const version = Anthelion.match(asset.name, assetRegex).groups[0];

			return { version, data: { asset, release } };
		},
		urls: ({ data: { asset } }) => [asset.browser_download_url],
		// Some releases have no text.
		releaseNotes: ({ data: { release } }) =>
			release.body
				? { source: 'github', owner, repo, tag: release.tag_name }
				: { releaseNotesUrl: release.html_url },
	});
}

export default {
	'tschoonj.GTKForWindows': gtkRuntime('gtk3'),
	'tschoonj.GTKForWindows.GTK2': gtkRuntime('gtk2'),
};
