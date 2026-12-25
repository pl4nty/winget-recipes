export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'minerva-archive',
		repo: 'worker',
	},
	urls: [
		'https://github.com/minerva-archive/worker/releases/download/v{version}/Minerva-v{version}-setup.exe',
	],
});
