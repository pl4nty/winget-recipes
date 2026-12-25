export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://reincubate.com/support/camo/release-notes/',
		regex: /<article id="(?<version>\d+(?:\.\d+)+)"(?:(?!<article id=")[\s\S])*?<\/svg>Windows</i,
	},
	urls: [
		{
			url: 'https://releases.reincubate.com/camo/camo-windows-{version}.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://reincubate.com/support/camo/release-notes/#{version}',
	},
});
