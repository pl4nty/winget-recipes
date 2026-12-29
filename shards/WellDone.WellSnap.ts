export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hashtriton',
		repo: 'wellsnap',
	},
	urls: [
		'https://github.com/hashtriton/wellsnap/releases/download/v{version}/WellSnap_{version}_x64-setup.exe',
	],
});
