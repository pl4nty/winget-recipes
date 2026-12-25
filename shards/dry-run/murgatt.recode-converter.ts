export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'murgatt',
		repo: 'recode-converter',
	},
	urls: [
		'https://github.com/murgatt/recode-converter/releases/download/v{version}/Recode-Converter-Windows-{version}-Setup.exe',
	],
});
