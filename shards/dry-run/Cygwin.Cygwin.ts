export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://cygwin.com/setup/',
		regex: /setup-(\d+(?:[._]\d+)+)\.x86\.exe/i,
	},
	urls: [
		'https://cygwin.com/setup/setup-{version}.x86.exe',
		'https://cygwin.com/setup/setup-{version}.x86_64.exe',
	],
});
