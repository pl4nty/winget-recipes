export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'studiorack',
		repo: 'studiorack-app',
	},
	urls: [
		'https://github.com/studiorack/studiorack-app/releases/download/v{version}/studiorack-win.exe',
	],
});
