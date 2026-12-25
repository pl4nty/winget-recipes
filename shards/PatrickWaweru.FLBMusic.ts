export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FLB-Music',
		repo: 'FLB-Music-Player',
	},
	urls: [
		'https://github.com/FLB-Music/FLB-Music-Player/releases/download/{github.rawTag}/FLB-Music-Setup-{version}.exe',
	],
});
