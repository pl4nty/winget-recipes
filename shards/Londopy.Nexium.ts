export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Londopy',
		repo: 'nexium',
	},
	urls: [
		'https://github.com/Londopy/nexium/releases/download/{github.rawTag}/nexium-{version}-setup-x64.exe',
	],
});
