export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tummychow',
		repo: 'git-absorb',
	},
	urls: [
		'https://github.com/tummychow/git-absorb/releases/download/{github.rawTag}/git-absorb-{version}-x86_64-pc-windows-msvc.zip',
	],
});
