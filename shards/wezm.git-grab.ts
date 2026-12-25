export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wezm',
		repo: 'git-grab',
	},
	urls: [
		'https://github.com/wezm/git-grab/releases/download/{github.rawTag}/git-grab-{github.rawTag}-x86_64-pc-windows-msvc.zip',
	],
});
