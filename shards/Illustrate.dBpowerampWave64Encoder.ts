export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dbpoweramp.com/codec-central-wave64.htm',
		regex: /Wave64 Release (?<version>\d+)<\/a>/i,
	},
	version: 'R{version}',
	urls: ['https://www.dbpoweramp.com/codecs-new/dBpoweramp-codec-wave64.exe'],
});
