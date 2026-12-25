export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'projectkudu',
		repo: 'ARMClient',
	},
	urls: ['https://github.com/projectkudu/ARMClient/releases/download/v{version}/ARMClient.zip'],
});
