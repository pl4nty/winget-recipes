export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'getzola',
		repo: 'zola',
	},
	urls: [
		'https://github.com/getzola/zola/releases/download/v{version}/zola-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
