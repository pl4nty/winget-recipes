export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'livekit',
		repo: 'livekit-cli',
	},
	urls: [
		'https://github.com/livekit/livekit-cli/releases/download/v{version}/lk_{version}_windows_amd64.zip',
		'https://github.com/livekit/livekit-cli/releases/download/v{version}/lk_{version}_windows_arm64.zip',
	],
});
