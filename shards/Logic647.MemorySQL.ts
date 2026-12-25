export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Logic647',
		repo: 'MemorySQL',
	},
	urls: [
		'https://github.com/Logic647/MemorySQL/releases/download/{github.rawTag}/MemorySQL-Setup-{version}.exe',
	],
});
