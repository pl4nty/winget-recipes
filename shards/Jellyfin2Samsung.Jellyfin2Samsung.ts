export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Jellyfin2Samsung',
		repo: 'Samsung-Jellyfin-Installer',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msi$/i,
	},
});
