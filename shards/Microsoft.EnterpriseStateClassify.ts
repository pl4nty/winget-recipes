export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'EnterpriseStateClassify',
	},
	urls: [
		'https://github.com/microsoft/EnterpriseStateClassify/releases/download/v{version}/EnterpriseStateClassify.exe',
	],
});
