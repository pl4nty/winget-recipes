export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'asciidocfx',
		repo: 'AsciidocFX',
	},
	urls: [
		'https://github.com/asciidocfx/AsciidocFX/releases/download/v{version}/AsciidocFX_Windows.exe',
	],
});
