export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'okteto',
		repo: 'okteto',
	},
	urls: ['https://github.com/okteto/okteto/releases/download/{version}/okteto.exe'],
});
