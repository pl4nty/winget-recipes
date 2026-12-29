export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cgi.ptvgroup.com/json/downloads-en.json',
		regex: /Setup_VISWALK_(\d+\.\d+-\d+)_x64\.exe/i,
	},
	urls: [
		'https://cgi.ptvgroup.com/visionSetups/Setups/VISWALK/270/Setup_VISWALK_{version}_x64.exe',
	],
});
