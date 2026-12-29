export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.screamingfrog.co.uk/products/seo-spider/getlatestversion.php',
		regex: /([\d.]+)/i,
	},
	urls: [
		'https://download.screamingfrog.co.uk/products/seo-spider/ScreamingFrogSEOSpider-{version}.exe',
	],
});
