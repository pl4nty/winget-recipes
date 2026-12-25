export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '105313059',
		repo: 'SWE40006-Deployment-Task1',
	},
	urls: [
		'https://github.com/105313059/SWE40006-Deployment-Task1/releases/download/v{version}/Package1.msi',
	],
});
