export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cyz-yt',
		repo: 'OrkaNote',
	},
	urls: [
		'https://github.com/cyz-yt/OrkaNote/releases/download/{version}/OrkaNote-{version}-setup.exe',
	],
});
