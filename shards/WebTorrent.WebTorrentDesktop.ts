export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'webtorrent',
		repo: 'webtorrent-desktop',
		tagRegex: /\.0$/,
	},
	urls: [
		'https://github.com/webtorrent/webtorrent-desktop/releases/download/{github.rawTag}/WebTorrent-{github.rawTag|v|}-full.nupkg',
	],
});
