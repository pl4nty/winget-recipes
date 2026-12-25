export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.namecoin.org/download/betas/',
		regex:
			/\/files\/electrum-nmc\/electrum-nmc-(?<raw>\d+(?:\.\d+)+)\/electrum-nmc-(?<version>nc\d+(?:\.\d+)+)-setup\.exe/i,
	},
	urls: [
		'https://www.namecoin.org/files/electrum-nmc/electrum-nmc-{captures.raw}/electrum-nmc-{version}-setup.exe',
	],
});
