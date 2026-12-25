export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Xieweikang123',
		repo: 'ReFast',
	},
	urls: [
		'https://github.com/Xieweikang123/ReFast/releases/download/{version}/ReFast_{version}_x64_zh-CN.msi',
	],
});
