export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'silviuk',
		repo: 'Lunifier',
	},
	urls: [
		'https://github.com/silviuk/Lunifier/releases/download/v{version}/Lunifier-Setup-{version}.exe',
	],
});
