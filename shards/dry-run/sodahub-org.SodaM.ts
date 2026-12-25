export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sodahub-org',
		repo: 'sodam',
	},
	urls: [
		'https://github.com/sodahub-org/sodam/releases/download/v{version}/sodam-{version}-windows-x64-setup.exe',
	],
});
