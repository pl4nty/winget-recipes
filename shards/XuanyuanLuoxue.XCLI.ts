export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xuanyuanluoxue',
		repo: 'x-cli',
	},
	urls: [
		'https://github.com/xuanyuanluoxue/x-cli/releases/download/v{version}/x-windows-x86_64.exe',
	],
});
