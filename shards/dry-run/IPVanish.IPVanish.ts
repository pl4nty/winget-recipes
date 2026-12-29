export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.ipvanish.com/software/setup-prod-v2/ipvanish-updates.xml',
		regex: /IPVanish-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://ipvanish.com/software/setup-prod-v2/IPVanish-{version}.exe'],
});
