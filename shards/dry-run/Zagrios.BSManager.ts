export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Zagrios',
		repo: 'bs-manager',
	},
	urls: [
		'https://github.com/Zagrios/bs-manager/releases/download/v{version}/BSManager-Setup-{version}.exe',
	],
});
