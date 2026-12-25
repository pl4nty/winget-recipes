export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Andersama',
		repo: 'obs-asio',
		method: 'api-latest',
		assetRegex: /-windows-x64-Installer\.exe$/i,
	},
});
