export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.allroundautomations.com/registered-plsqldev/',
		regex: /files\/registered\/plsqldev(\d+)x64\.msi/i,
	},
	version: {
		source: 'display',
	},
	urls: ['https://www.allroundautomations.com/files/plsqldev{version}x64.msi'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
