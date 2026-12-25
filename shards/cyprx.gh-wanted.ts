export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cyprx',
		repo: 'gh-wanted',
	},
	urls: [
		'https://github.com/cyprx/gh-wanted/releases/download/{github.rawTag}/gh-wanted-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
