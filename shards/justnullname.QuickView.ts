export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'justnullname',
		repo: 'QuickView',
		method: 'api-latest',
		assetRegex: /^QuickView_Installer_.*\.exe$/i,
	},
});
