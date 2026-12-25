export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jeffu231',
		repo: 'Radio-Automation',
	},
	urls: [
		'https://github.com/jeffu231/Radio-Automation/releases/download/v{version}/Radio-Automation-v{version}-x64.msi',
	],
});
