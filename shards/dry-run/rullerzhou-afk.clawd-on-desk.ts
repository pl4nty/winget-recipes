export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rullerzhou-afk',
		repo: 'clawd-on-desk',
	},
	urls: [
		'https://github.com/rullerzhou-afk/clawd-on-desk/releases/download/v{version}/Clawd-on-Desk-Setup-{version}-x64.exe',
		'https://github.com/rullerzhou-afk/clawd-on-desk/releases/download/v{version}/Clawd-on-Desk-Setup-{version}-arm64.exe',
	],
});
