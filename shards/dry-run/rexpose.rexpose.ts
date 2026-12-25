export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rexpose',
		repo: 'rexpose',
	},
	urls: [
		'https://github.com/rexpose/rexpose/releases/download/{version}/rexpose_Windows_x86_64.zip',
	],
});
