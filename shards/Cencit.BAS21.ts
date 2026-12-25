export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://bas21.no/download/',
		regex: /download\.bas21\.no\/bas21\/BAS21-(\d+(?:\.\d+)+)-x64\.msi/i,
	},
	urls: ['https://download.bas21.no/bas21/BAS21-{version}-x64.msi'],
});
