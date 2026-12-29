export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.seafile.com/en/download/',
		regex: /seafile-downloads\/seafile-(\d+(?:\.\d+)+)-en\.msi/i,
	},
	urls: ['https://sos-ch-dk-2.exo.io/seafile-downloads/seafile-{version}-en.msi'],
});
