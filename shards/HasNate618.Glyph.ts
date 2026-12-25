export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HasNate618',
		repo: 'Glyph',
	},
	urls: [
		'https://github.com/HasNate618/Glyph/releases/download/{github.rawTag}/Glyph-win-arm64-v{version}.zip',
		'https://github.com/HasNate618/Glyph/releases/download/{github.rawTag}/Glyph-win-x64-v{version}.zip',
	],
});
