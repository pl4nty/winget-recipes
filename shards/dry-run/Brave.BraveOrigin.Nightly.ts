const installers = [
	['Setup32.exe', 'x86'],
	['Setup.exe', 'x64'],
	['SetupArm64.exe', 'arm64'],
] as const;

// Releases are named "Nightly v1.103.7 (Chromium 159.0.8195.60)" and installers can be uploaded later, so take the
// newest Nightly release that has all of them. The package version is prefixed with the Chromium major version
export default defineShard({
	strategy: async () => {
		const { data: releases } = await Anthelion.github.rest.repos.listReleases({
			owner: 'brave',
			repo: 'brave-browser',
			per_page: 100,
		});

		for (const release of releases) {
			const name = /^Nightly v(\d+(?:\.\d+)+)\b.*Chromium (\d+)\./.exec(release.name ?? '');
			if (release.draft || !name) continue;
			const urls = installers.flatMap(([suffix, architecture]) =>
				['StandaloneSilentNightly', 'StandaloneNightly'].flatMap((kind) => {
					const asset = release.assets.find((asset) => asset.name === `BraveOrigin${kind}${suffix}`);
					return asset
						? [{ url: asset.browser_download_url, overrides: { Architecture: architecture } }]
						: [];
				}),
			);
			if (urls.length < 2 * installers.length) continue;

			return { version: `${name[2]}.${name[1]}`, data: { urls } };
		}

		throw new Error('No Brave Origin Nightly release with all Windows installers found');
	},
	urls: ({ data: { urls } }) => urls,
});
