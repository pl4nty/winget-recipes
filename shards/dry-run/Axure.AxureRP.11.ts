export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.axure.com/release-history/rp11',
		regex: /Axure RP (?<version>(?<major>\d+)\.(?<minor>\d+)\.\d+\.(?<build>\d+)) for Windows/i,
	},
	urls: [
		{
			url: 'https://axure.cachefly.net/versions/{captures.major}-{captures.minor}/AxureRP-Setup-{captures.build}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.axure.com/release-history/rp11',
	},
});
