export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pangeacyber',
		repo: 'pangea-cli',
	},
	urls: [
		'https://github.com/pangeacyber/pangea-cli/releases/download/{github.rawTag}/pangea-windows-386.zip',
		'https://github.com/pangeacyber/pangea-cli/releases/download/{github.rawTag}/pangea-windows-arm64.zip',
		'https://github.com/pangeacyber/pangea-cli/releases/download/{github.rawTag}/pangea-windows-amd64.zip',
	],
});
