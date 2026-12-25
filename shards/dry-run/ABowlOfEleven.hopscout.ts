export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ABowlOfEleven',
		repo: 'hopscout',
	},
	urls: [
		'https://github.com/ABowlOfEleven/hopscout/releases/download/v{version}/hopscout-{version}-x64.msi',
	],
});
