export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openclaw-easy',
		repo: 'ViralMint',
	},
	urls: [
		'https://github.com/openclaw-easy/ViralMint/releases/download/v{version}/ViralMint-{version}-win.zip',
	],
});
