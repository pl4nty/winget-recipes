export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'roadrunner-server',
		repo: 'roadrunner',
	},
	urls: [
		'https://github.com/roadrunner-server/roadrunner/releases/download/v{version}/roadrunner-{version}-windows-amd64.zip',
	],
});
