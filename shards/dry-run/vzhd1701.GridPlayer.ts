export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vzhd1701',
		repo: 'gridplayer',
	},
	urls: [
		'https://github.com/vzhd1701/gridplayer/releases/download/v{version}/GridPlayer-{version}-win64-install.exe',
		'https://github.com/vzhd1701/gridplayer/releases/download/v{version}/GridPlayer-{version}-winarm64-install.exe',
	],
});
