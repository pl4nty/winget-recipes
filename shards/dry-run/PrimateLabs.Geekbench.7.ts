export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.primatelabs.com/release/geekbench7/',
		regex: /">Geekbench\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://geekbench-cdn.b-cdn.net/Geekbench-{version}-WindowsSetup.exe'],
});
