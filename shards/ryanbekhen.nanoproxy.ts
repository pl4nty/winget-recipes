export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ryanbekhen',
		repo: 'nanoproxy',
	},
	urls: [
		'https://github.com/ryanbekhen/nanoproxy/releases/download/v{version}/nanoproxy_Windows_x86_64.zip',
	],
});
