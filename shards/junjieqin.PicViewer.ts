export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'junjieqin97',
		repo: 'PicViewer',
	},
	urls: [
		'https://github.com/junjieqin97/PicViewer/releases/download/{github.rawTag}/PicViewer-{version}.msi',
	],
});
