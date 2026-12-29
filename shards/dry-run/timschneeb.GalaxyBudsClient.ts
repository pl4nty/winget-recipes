export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'timschneeb',
		repo: 'GalaxyBudsClient',
		method: 'api-latest',
		assetRegex:
			/^(?:GalaxyBudsClient_Windows_64bit_Portable\.exe|GalaxyBudsClient_Windows_64bit_Setup\.exe)$/i,
	},
});
