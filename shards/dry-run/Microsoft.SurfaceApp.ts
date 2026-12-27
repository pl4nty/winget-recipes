export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.microsoft.com/download/details.aspx?id=105302',
		regex:
			/"(?<url>https:\/\/download\.microsoft\.com\/download\/[^"]*_(?<version>\d+(?:\.\d+){3})_Desktop_[^"]*)"/i,
	},
	urls: ['{captures.url}'],
});
