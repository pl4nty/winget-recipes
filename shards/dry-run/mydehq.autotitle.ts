export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mydehq',
		repo: 'autotitle',
	},
	urls: [
		'https://github.com/mydehq/autotitle/releases/download/v{version}/autotitle-windows-amd64.exe',
	],
});
