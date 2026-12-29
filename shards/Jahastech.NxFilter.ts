export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://nxfilter.org/p4/download/',
		regex: /dn1\.nxfilter\.org\/nxfilter-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://dn1.nxfilter.org/nxfilter-{version}.exe'],
});
