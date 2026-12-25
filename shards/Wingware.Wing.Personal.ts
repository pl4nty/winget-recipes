export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://wingware.com/downloads/wing-personal',
		regex: /pub\/wing-personal\/(?<version>\d+(?:\.\d+)+)\/wing-personal-\k<version>\.exe/i,
	},
	urls: [
		{
			url: 'https://wingware.com/pub/wing-personal/{version}/wing-personal-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://wingware.com/pub/wing-personal/{captures.version}/CHANGELOG.txt',
	},
});
