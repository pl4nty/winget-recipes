export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'uncrustify',
		repo: 'uncrustify',
		tagRegex: /^uncrustify-/,
	},
	urls: [
		'https://github.com/uncrustify/uncrustify/releases/download/{github.rawTag}/uncrustify-{version}_f-win64.zip',
		'https://github.com/uncrustify/uncrustify/releases/download/{github.rawTag}/uncrustify-{version}_f-win32.zip',
	],
});
