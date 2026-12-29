export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.advanced-ip-scanner.com/download/',
		regex: /Advanced_IP_Scanner_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://download.advanced-ip-scanner.com/download/files/Advanced_IP_Scanner_{version}.exe',
	],
});
