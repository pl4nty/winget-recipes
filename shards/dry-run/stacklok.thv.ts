export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stacklok',
		repo: 'toolhive',
	},
	urls: [
		'https://github.com/stacklok/toolhive/releases/download/v{version}/toolhive_{version}_windows_arm64.zip',
		'https://github.com/stacklok/toolhive/releases/download/v{version}/toolhive_{version}_windows_amd64.zip',
	],
});
