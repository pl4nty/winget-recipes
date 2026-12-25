export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dbpoweramp.com/codec-central-m4a.htm',
		regex: /QAAC \(iTunes\) Encoder Release\s+(\d+)<\/a>/i,
	},
	version: 'R{version}',
	urls: [
		'https://www.dbpoweramp.com/codecs-new/dBpoweramp-Codec-m4a%20QAAC%20(iTunes)%20Encoder.exe',
	],
	replace: true,
});
