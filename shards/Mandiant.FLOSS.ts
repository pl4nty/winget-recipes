export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mandiant',
		repo: 'flare-floss',
	},
	urls: [
		'https://github.com/mandiant/flare-floss/releases/download/{github.rawTag}/floss-v{version}-windows.zip',
	],
});
