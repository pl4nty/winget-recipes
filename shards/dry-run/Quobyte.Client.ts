export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://packages.quobyte.com/repo/current/Windows/',
		regex: /quobyte-client-(\d+(?:\.\d+)+)-win64\.msi'/i,
	},
	urls: ['https://packages.quobyte.com/repo/current/Windows/quobyte-client-{version}-win64.msi'],
});
