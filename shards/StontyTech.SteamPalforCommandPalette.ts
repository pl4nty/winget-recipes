export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sht2017',
		repo: 'SteamCmdPalExtension',
		method: 'api-latest',
	},
	version: '{version}.0',
});
