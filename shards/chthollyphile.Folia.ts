export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chthollyphile',
		repo: 'folia-major',
	},
	urls: [
		'https://github.com/chthollyphile/folia-major/releases/download/{github.rawTag}/Folia-Setup-{version}.exe',
	],
});
