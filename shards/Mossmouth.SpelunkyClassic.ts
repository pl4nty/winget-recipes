export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.spelunkyworld.com/original.html',
		regex: /derekyu\.com\/games\/spelunky_(?<major>\d+)_(?<minor>\d+)\.zip/i,
	},
	version: '{captures.major}.{captures.minor}',
	urls: ['https://www.derekyu.com/games/spelunky_{captures.major}_{captures.minor}.zip'],
});
