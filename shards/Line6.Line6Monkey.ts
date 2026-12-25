export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://line6.com/software/Line%206%20Monkey',
		regex:
			/<b>Version (?<version>\d+(?:\.\d+)+)<\/b>(?:(?!software-results)[\s\S])*?Compatible OS:<\/b>\s*Windows(?:(?!software-results)[\s\S])*?(?:readeula\.html|getrelease)\?rid=(?<rid>\d+)/i,
	},
	urls: ['https://line6.com/getrelease?rid={captures.rid}'],
	releaseNotes: {
		releaseNotesUrl: 'https://line6.com/software/Line%206%20Monkey',
	},
});
