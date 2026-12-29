export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'precisioncrab',
		repo: 'daynizer-desktop',
	},
	urls: [
		'https://github.com/precisioncrab/daynizer-desktop/releases/download/v{version}/Daynizer-Setup-{version}.exe',
	],
});
