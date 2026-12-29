export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'graphixxgeek-boop',
		repo: 'VRAM-Zero-by-MEXAGORA',
	},
	urls: [
		'https://github.com/graphixxgeek-boop/VRAM-Zero-by-MEXAGORA/releases/download/v{version}/VRAM_Zero_Setup_{version}.exe',
	],
});
