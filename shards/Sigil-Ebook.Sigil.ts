export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Sigil-Ebook',
		repo: 'Sigil',
	},
	urls: [
		'https://github.com/Sigil-Ebook/Sigil/releases/download/{version}/Sigil-{version}-Windows-x64-Setup.exe',
	],
});
