export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://github.com/miniant-git/REAL/releases.atom',
		regex: /\/releases\/tag\/(?<tag>[^"]+)"\/>\s*<title>REAL v(?<version>\d+(?:\.\d+)+)<\/title>/i,
	},
	urls: [
		{
			url: 'https://github.com/miniant-git/REAL/releases/download/{captures.tag}/REAL.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/miniant-git/REAL/releases',
	},
});
