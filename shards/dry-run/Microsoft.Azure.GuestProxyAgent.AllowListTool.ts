export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Azure',
		repo: 'GuestProxyAgent',
	},
	urls: ['https://github.com/Azure/GuestProxyAgent/releases/download/{version}/allowListTool.exe'],
});
