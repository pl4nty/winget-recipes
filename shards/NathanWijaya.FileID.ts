export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nathanwijaya',
		repo: 'FileID',
		method: 'api-latest',
		assetRegex: /^FileIDInstaller\.msi$/,
	},
});
