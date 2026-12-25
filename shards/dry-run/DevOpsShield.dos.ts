export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'devopsshield',
		repo: 'devops-shield',
	},
	urls: [
		'https://github.com/devopsshield/devops-shield/releases/download/v{version}/dos-{version}-win-x64.zip',
	],
});
