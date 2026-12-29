export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stronxyo',
		repo: 'quarter',
	},
	urls: [
		'https://github.com/stronxyo/quarter/releases/download/v{version}/quarter_{version}_windows_arm64.zip',
		'https://github.com/stronxyo/quarter/releases/download/v{version}/quarter_{version}_windows_amd64.zip',
	],
});
