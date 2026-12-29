export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'werx1212',
		repo: 'happ-split',
	},
	urls: [
		'https://github.com/werx1212/happ-split/releases/download/v{version}/HappSplit-Full.exe',
	],
});
