export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://hexler.net/touchosc',
		regex: /touchosc-bridge-(\d+(?:\.\d+)+)-win-x64\.exe/i,
	},
	urls: ['https://downloads.hexler.net/touchosc/touchosc-bridge-{version}-win-x64.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://hexler.net/touchosc/bridge-releases',
	},
});
