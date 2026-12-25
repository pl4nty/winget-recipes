export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arcusmaximus',
		repo: 'YTSubConverter',
	},
	urls: [
		'https://github.com/arcusmaximus/YTSubConverter/releases/download/{github.rawTag}/YTSubConverter.exe',
	],
});
