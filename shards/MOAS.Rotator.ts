export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://moas.m1dst.co.uk/server/rotator-changelog/',
		regex: /-h\d+"><h\d+\s*id="\d+---\d+-\d+-\d+">\[(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://downloads.moas.m1dst.co.uk/server/releases/v{version}/moas-rotator-win-x64-v{version}.zip',
		'https://downloads.moas.m1dst.co.uk/server/releases/v{version}/moas-rotator-win-x86-v{version}.zip',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://moas.m1dst.co.uk/server/rotator-changelog/',
	},
});
