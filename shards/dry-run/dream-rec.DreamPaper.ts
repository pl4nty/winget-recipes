export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dream-rec',
		repo: 'dreampaper',
	},
	urls: [
		'https://github.com/dream-rec/dreampaper/releases/download/v{version}/dreampaper-{version}-setup.exe',
	],
});
