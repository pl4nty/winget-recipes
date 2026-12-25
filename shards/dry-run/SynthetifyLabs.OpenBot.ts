export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openbot-hub',
		repo: 'openbot',
	},
	urls: [
		'https://github.com/openbot-hub/openbot/releases/download/v{version}/OpenBot-{version}-x64.exe',
	],
});
