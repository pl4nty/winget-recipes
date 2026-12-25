export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.activequerybuilder.com/news.php?num=5&sec=4&tpl=rss-ads-history-rich.tpl&xml=1',
		regex: /<title>FlySpeed SQL Query v\.(\d+(?:\.\d+)+) changelog<\/title>/i,
	},
	urls: [
		'https://www.activedbsoft.com/files/sqlquerytool.exe',
		'https://www.activedbsoft.com/files/sqlquerytool-x64.exe',
	],
});
