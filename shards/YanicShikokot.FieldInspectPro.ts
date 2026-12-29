export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yanic-shikokot',
		repo: 'Instant-',
	},
	urls: [
		'https://github.com/yanic-shikokot/Instant-/releases/download/v{version}/FieldInspect-Pro-Setup-{version}-x64.exe',
	],
});
