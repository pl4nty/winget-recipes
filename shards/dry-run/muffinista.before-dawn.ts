export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'muffinista',
		repo: 'before-dawn',
	},
	urls: [
		'https://github.com/muffinista/before-dawn/releases/download/v{version}/Before-Dawn-Setup-{version}.exe',
	],
});
