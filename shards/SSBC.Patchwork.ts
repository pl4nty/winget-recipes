export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ssbc',
		repo: 'patchwork',
	},
	urls: [
		'https://github.com/ssbc/patchwork/releases/download/{github.rawTag}/Patchwork-Setup-{version}.exe',
	],
});
