export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'magiksoft',
		repo: 'aider-desk',
	},
	urls: [
		'https://github.com/magiksoft/aider-desk/releases/download/v{version}/aider-desk-{version}-setup.exe',
	],
});
