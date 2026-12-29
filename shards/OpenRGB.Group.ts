// Codeberg release assets carry a commit hash, so read the MSI name from the latest release.
// PackageVersion upstream is the MSI version (ARP DisplayVersion), not the release tag.
function plugin(repo: string) {
	return defineShard({
		strategy: async () => {
			const release = (await fetch(
				`https://codeberg.org/api/v1/repos/OpenRGB/${repo}/releases/latest`,
			).then((response) => response.json())) as {
				tag_name: string;
				assets: { name: string; browser_download_url: string }[];
			};
			const msi = release.assets.find((asset) => /_Windows_64_[0-9a-f]+\.msi$/i.test(asset.name));
			if (!msi) throw new Error(`No Windows MSI in ${release.tag_name}`);

			return { version: { source: 'display' }, data: { release, msi } };
		},
		state: ({ data: { release } }) => release.tag_name,
		urls: ({ data: { msi } }) => [msi.browser_download_url],
		releaseNotes: ({ data: { release } }) => ({
			releaseNotesUrl: `https://codeberg.org/OpenRGB/${repo}/releases/tag/${release.tag_name}`,
		}),
	});
}

export default {
	'OpenRGB.OpenRGBHardwareSyncPlugin': plugin('OpenRGBHardwareSyncPlugin'),
	'OpenRGB.OpenRGBVisualMapPlugin': plugin('OpenRGBVisualMapPlugin'),
};
