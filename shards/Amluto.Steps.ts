export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amluto-solutions',
		repo: 'steps',
	},
	urls: [
		'https://github.com/amluto-solutions/steps/releases/download/v{version}/amluto-steps-{version}-x64-setup.exe',
		'https://github.com/amluto-solutions/steps/releases/download/v{version}/amluto-steps-{version}-x64.msi',
	],
});
