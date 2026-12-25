export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://discriminator.nl/pdw/index-en.html',
		regex: /pdw(\d+\.\d+)-full\.zip/i,
	},
	urls: ['https://discriminator.nl/pdw/pdw{version}-full.zip'],
});
