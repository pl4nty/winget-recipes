export default {
	'Axure.AxureRP.9': defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: ['https://axure.cachefly.net/versions/9-0/AxureRP-Setup-3754.exe'],
		state: {
			source: 'response-header',
			url: 'https://axure.cachefly.net/versions/9-0/AxureRP-Setup-3754.exe',
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl: 'https://www.axure.com/changelog',
		},
		replace: true,
	}),
	// The RP 10 release history lists every build under its own <h3>; only the
	// section for this version becomes the release notes, passed to the html
	// source as a data: URL.
	'Axure.AxureRP.10': defineShard({
		strategy: async () => {
			const html = await fetch('https://www.axure.com/release-history/rp10').then((response) =>
				response.text(),
			);
			const {
				captures: { version, build },
			} = Anthelion.match(html, /<h3>Axure RP (?<version>10\.0\.0\.(?<build>\d+))<\/h3>/);
			const {
				groups: [entry],
			} = Anthelion.match(
				html,
				new RegExp(
					`<h3>Axure RP ${version.replaceAll('.', '\\.')}</h3>(?:<p><i>[\\s\\S]*?</i></p>)?([\\s\\S]*?)(?=<h3>|$)`,
				),
			);

			return { version, data: { build, entry } };
		},
		urls: ({ data: { build } }) => [
			{
				url: `https://axure.cachefly.net/versions/10-0/AxureRP-Setup-${build}.exe`,
				overrides: { Architecture: 'x64' },
			},
		],
		releaseNotes: ({ data: { entry } }) => ({
			source: 'html',
			sourceUrl: `data:text/html,${encodeURIComponent(entry)}`,
			releaseNotesUrl: 'https://www.axure.com/release-history',
			cleanup: false,
		}),
	}),
};
