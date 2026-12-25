export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dbpoweramp.com/codec-central-cli.htm',
		regex: /CLI Encoder Release (?<version>\d+)<\/a>/i,
	},
	version: 'R{version}',
	urls: ['https://www.dbpoweramp.com/codecs-new/dBpoweramp-Codec-CLIEncoder.exe'],
});
