export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'robinovitch61',
		repo: 'webtoon-dl',
	},
	urls: [
		'https://github.com/robinovitch61/webtoon-dl/releases/download/v{version}/webtoon-dl_{version}_Windows_i386.zip',
		'https://github.com/robinovitch61/webtoon-dl/releases/download/v{version}/webtoon-dl_{version}_Windows_x86_64.zip',
		'https://github.com/robinovitch61/webtoon-dl/releases/download/v{version}/webtoon-dl_{version}_Windows_arm64.zip',
	],
});
