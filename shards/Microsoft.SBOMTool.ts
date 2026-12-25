export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'sbom-tool',
	},
	urls: [
		'https://github.com/microsoft/sbom-tool/releases/download/v{version}/sbom-tool-win-x64.exe',
	],
});
