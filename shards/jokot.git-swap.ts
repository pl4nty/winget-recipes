export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jokot',
		repo: 'git-swap',
	},
	urls: [
		'https://github.com/jokot/git-swap/releases/download/{github.rawTag}/git-swap_Windows_arm64.zip',
		'https://github.com/jokot/git-swap/releases/download/{github.rawTag}/git-swap_Windows_x86_64.zip',
	],
});
