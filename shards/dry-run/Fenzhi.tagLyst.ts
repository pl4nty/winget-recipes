export default defineShard({
	strategy: 'page-match',
	version: '{captures.major}.{captures.minor}',
	pageMatch: {
		url: 'https://www.taglyst.com/download-next',
		regex: /\/tagLyst\.Next\.setup\.(?<major>\d)(?<minor>\d+)\.exe/i,
	},
	urls: [
		'https://taglyst.oss-cn-hangzhou.aliyuncs.com/release/tagLyst.Next.setup.{captures.major}{captures.minor}.exe',
	],
});
