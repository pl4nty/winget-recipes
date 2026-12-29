export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.antutu.com/',
		regex: /(?<link>https?:[^"'\s<>]*?AntutuBenchmark_x64_Setup\.exe)/i,
	},
	urls: ['{captures.link}'],
});
