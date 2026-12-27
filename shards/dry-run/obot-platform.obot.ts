export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'obot-platform',
		repo: 'obot',
	},
	urls: [
		'https://github.com/obot-platform/obot/releases/download/{github.rawTag}/obot_v{version}_windows_amd64.zip',
		'https://github.com/obot-platform/obot/releases/download/{github.rawTag}/obot_v{version}_windows_arm64.zip',
	],
	version: 'vv{version}',
});
