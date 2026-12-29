export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cyz-yt',
		repo: 'OrkaPlayer',
	},
	urls: [
		'https://github.com/cyz-yt/OrkaPlayer/releases/download/{version}/OrkaPlayer-{version}-setup.exe',
	],
});
