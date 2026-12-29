export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ayoisaiah',
		repo: 'focus',
	},
	urls: [
		'https://github.com/ayoisaiah/focus/releases/download/v{version}/focus_{version}_windows_arm64.zip',
		'https://github.com/ayoisaiah/focus/releases/download/v{version}/focus_{version}_windows_amd64.zip',
	],
});
