const installers = [
	['Setup32.exe', 'x86'],
	['Setup.exe', 'x64'],
	['SetupArm64.exe', 'arm64'],
] as const;

// versions.brave.com lags behind GitHub for this channel. Releases are named "Beta v1.103.55 (Chromium 160.0.8195.60)" and
// installers can be uploaded later, so take the newest Beta release that has all of them.
export default defineShard({
	strategy: async () => {
		const { data: releases } = await Anthelion.github.rest.repos.listReleases({
			owner: 'brave',
			repo: 'brave-browser',
			per_page: 100,
		});

		for (const release of releases) {
			const name = /^Beta v(\d+(?:\.\d+)+)\b.*Chromium (\d+)\./.exec(release.name ?? '');
			if (release.draft || !name) continue;
			const urls = installers.flatMap(([suffix, architecture]) =>
				['StandaloneSilentBeta', 'StandaloneBeta'].flatMap((kind) => {
					const asset = release.assets.find(
						(asset) => asset.name === `BraveBrowser${kind}${suffix}`,
					);
					return asset
						? [{ url: asset.browser_download_url, overrides: { Architecture: architecture } }]
						: [];
				}),
			);
			if (urls.length < 2 * installers.length) continue;

			// The package version is prefixed with the Chromium major version
			return { version: `${name[2]}.${name[1]}`, data: { urls } };
		}

		throw new Error('No Brave Beta release with all Windows installers found');
	},
	urls: ({ data: { urls } }) => urls,
});
