export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dixahq',
		repo: 'dixa-desktop-app-release',
		method: 'api-latest',
		assetRegex: /^dixa-setup-[\d.]+\.msi$/,
	},
});
