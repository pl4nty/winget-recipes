export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zeze89',
		repo: 'nightmare-tv-releases',
	},
	urls: [
		'https://github.com/zeze89/nightmare-tv-releases/releases/download/v{version}/Nightmare-{version}-Setup.exe',
	],
});
