export default {
	// Releases are tagged v4.7.6, but the package version carries the build number
	// from the MSI name (MuseScore-Studio-4.7.6.261022093-x86_64.msi).
	// x64 first (the upstream installer), then any ARM build the release ships.
	'Musescore.Musescore': defineShard({
		strategy: async () => {
			const release = await Anthelion.getLatestRelease({
				owner: 'musescore',
				repo: 'MuseScore',
			});

			const msis = release
				.urls()
				.filter((url) => /\/MuseScore-Studio-[\d.]+-(?:x86_64|aarch64|arm64)\.msi$/i.test(url));
			const version = Anthelion.match(msis[0], /MuseScore-Studio-(\d+(?:\.\d+){3})-/).groups[0];

			const urls = () => [
				...msis.filter((url) => /x86_64\.msi$/i.test(url)),
				...msis.filter((url) => !/x86_64\.msi$/i.test(url)),
			];

			return { version, data: { urls, release } };
		},
		urls: ({ data: { urls } }) => urls(),
		releaseNotes: ({ data: { release } }) => ({
			source: 'github',
			owner: 'musescore',
			repo: 'MuseScore',
			tag: release.rawTag,
		}),
	}),
	// MuseScore 3 is the legacy 3.x line of musescore/MuseScore, and its MSI names carry the 4-part build version.
	// MuseScore serves the same MSIs from its jsDelivr endpoint, which the manifests use.
	'Musescore.Musescore.3': defineShard({
		strategy: async () => {
			const release = await Anthelion.getLatestRelease({
				owner: 'musescore',
				repo: 'MuseScore',
				kind: 'stable',
				tagRegex: /^v(?=3\.)/,
				sortByVersion: true,
				perPage: 100,
			});
			const asset = (arch: string) =>
				release.assets.find((a) =>
					new RegExp(`^MuseScore-3(?:\\.\\d+)+-${arch}\\.msi$`).test(a.name),
				);
			const x64 = asset('x86_64');
			const x86 = asset('x86');
			if (!x64 || !x86) throw new Error(`No MuseScore 3 MSI assets on ${release.rawTag}`);
			const version = x64.name.replace(/^MuseScore-/, '').replace(/-x86_64\.msi$/, '');

			return { version, data: { x64, x86, release } };
		},
		urls: ({ data: { x64, x86, release } }) =>
			[x64, x86].map((a) => `https://cdn.jsdelivr.net/musescore/${release.rawTag}/${a.name}`),
		releaseNotes: ({ data: { release } }) => ({
			releaseNotesUrl: `https://github.com/musescore/MuseScore/releases/tag/${release.rawTag}`,
		}),
	}),
};
