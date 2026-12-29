export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'z-x',
		repo: 'github-pr-check',
	},
	urls: [
		'https://github.com/z-x/github-pr-check/releases/download/v{version}/github-pr-check-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
