export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'reckel-jm',
		repo: 'cantara',
	},
	urls: [
		'https://github.com/reckel-jm/cantara/releases/download/{github.rawTag}/cantara-{version}_setup_win64.exe',
	],
});
