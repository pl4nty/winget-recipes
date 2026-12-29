export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Bacondude117',
		repo: 'imsu',
	},
	urls: [
		'https://github.com/Bacondude117/imsu/releases/download/v{version}/IMSU-Setup-{version}-beta.exe',
	],
});
