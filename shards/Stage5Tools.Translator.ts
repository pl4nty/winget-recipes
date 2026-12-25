export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mikey1384',
		repo: 'translator',
	},
	urls: [
		'https://github.com/mikey1384/translator/releases/download/v{version}/Translator-Setup-{version}.exe',
	],
});
