export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'damianh',
		repo: 'browser-wrangler',
	},
	urls: [
		'https://github.com/damianh/browser-wrangler/releases/download/v{version}/BrowserWrangler-{version}-x64-setup.exe',
		'https://github.com/damianh/browser-wrangler/releases/download/v{version}/BrowserWrangler-{version}-arm64-setup.exe',
	],
});
