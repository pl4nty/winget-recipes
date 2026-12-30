export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://prowessiq.cmie.com/kommon/bin/sr.php?kall=wdlprowiq'],
	state: {
		source: 'response-header',
		url: 'https://prowessiq.cmie.com/kommon/bin/sr.php?kall=wdlprowiq',
		header: 'content-length',
	},
	replace: true,
});
