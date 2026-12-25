export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LBEILC',
		repo: 'Multiplane',
	},
	urls: [
		'https://github.com/LBEILC/Multiplane/releases/download/v{version}/Multiplane-Setup-{version}-x64.exe',
	],
});
