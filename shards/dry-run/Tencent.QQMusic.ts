export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://y.qq.com/download/download.js',
		regex: /(?<link>https:[^"]+QQMusic(?<version>\d+\.\d+)[\d.]*\.exe[^"]*)/i,
	},
	urls: ['{captures.link}'],
});
