export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.antutu.com/download.htm?to=AI',
		regex: /(?<link>https?:[^"'\s<>]*?AITUTU_LLM_Benchmark_x64_Setup\.exe)/i,
	},
	urls: ['{captures.link}'],
});
