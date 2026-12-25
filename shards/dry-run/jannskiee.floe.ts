export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jannskiee',
		repo: 'floe',
	},
	urls: [
		'https://github.com/jannskiee/floe/releases/download/v{version}/floe_{version}_windows_arm64.zip',
		'https://github.com/jannskiee/floe/releases/download/v{version}/floe_{version}_windows_amd64.zip',
	],
});
