export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yancharkin',
		repo: 'SpelunkyClassicHD',
	},
	urls: [
		'https://github.com/yancharkin/SpelunkyClassicHD/releases/download/{version}/spelunky_classic_hd-windows-x86_64.zip',
		'https://github.com/yancharkin/SpelunkyClassicHD/releases/download/{version}/spelunky_classic_hd-windows-arm64.zip',
	],
});
