export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'OpenBoard-org',
		repo: 'OpenBoard',
		method: 'api-latest',
		assetRegex: /^OpenBoard_Installer_[\d.]+\.exe$/i,
	},
});
