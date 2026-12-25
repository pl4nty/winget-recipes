export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'snowdreamtech',
		repo: 'UniRTM',
	},
	urls: [
		'https://github.com/snowdreamtech/UniRTM/releases/download/v{version}/unirtm_{version}_windows_amd64.zip',
		'https://github.com/snowdreamtech/UniRTM/releases/download/v{version}/unirtm_{version}_windows_386.zip',
		'https://github.com/snowdreamtech/UniRTM/releases/download/v{version}/unirtm_{version}_windows_arm64.zip',
	],
});
