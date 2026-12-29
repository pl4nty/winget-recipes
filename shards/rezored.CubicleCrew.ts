export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rezored',
		repo: 'cubicle-crew',
	},
	urls: [
		'https://github.com/rezored/cubicle-crew/releases/download/v{version}/CubicleCrew-Setup-{version}.exe',
	],
});
