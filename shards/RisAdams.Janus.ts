export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'risadams',
		repo: 'Janus',
	},
	urls: [
		'https://github.com/risadams/Janus/releases/download/v{version}/janus_{version}_windows_amd64.zip',
		'https://github.com/risadams/Janus/releases/download/v{version}/janus_{version}_windows_arm64.zip',
	],
});
