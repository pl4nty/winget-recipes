export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WinSSHTerm',
		repo: 'WinSSHTerm',
	},
	urls: [
		'https://github.com/WinSSHTerm/WinSSHTerm/releases/download/{version}/WinSSHTerm-{version}-x64.msi',
		'https://github.com/WinSSHTerm/WinSSHTerm/releases/download/{version}/WinSSHTerm-{version}-arm64.msi',
	],
});
