export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hamidfzm',
		repo: 'glyph',
	},
	urls: [
		'https://github.com/hamidfzm/glyph/releases/download/{github.rawTag}/Glyph_{version}_x64_en-US.msi',
		'https://github.com/hamidfzm/glyph/releases/download/{github.rawTag}/Glyph_{version}_x64-setup.exe',
	],
});
