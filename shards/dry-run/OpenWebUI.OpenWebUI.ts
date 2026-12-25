export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'open-webui',
		repo: 'desktop',
	},
	urls: [
		'https://github.com/open-webui/desktop/releases/download/v{version}/open-webui-x64-setup.exe',
		'https://github.com/open-webui/desktop/releases/download/v{version}/open-webui-arm64-setup.exe',
	],
});
