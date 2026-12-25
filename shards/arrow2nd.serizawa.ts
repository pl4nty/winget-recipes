export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arrow2nd',
		repo: 'serizawa',
	},
	urls: [
		'https://github.com/arrow2nd/serizawa/releases/download/{github.rawTag}/serizawa-{version}.exe',
	],
});
