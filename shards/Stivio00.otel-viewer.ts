export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stivio00',
		repo: 'otel-viewer',
	},
	urls: [
		'https://github.com/stivio00/otel-viewer/releases/download/v{version}/otel-viewer_{version}_x64-setup.exe',
	],
});
