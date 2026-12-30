export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'borisdvlpr',
		repo: 'gotail',
	},
	urls: [
		'https://github.com/borisdvlpr/gotail/releases/download/{github.rawTag}/gotail_Windows_arm64.zip',
		'https://github.com/borisdvlpr/gotail/releases/download/{github.rawTag}/gotail_Windows_x86_64.zip',
	],
});
