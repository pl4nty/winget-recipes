export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://posit.co/wp-content/uploads/downloads.json',
		path: 'rstudio.open_source.stable.version',
	},
	urls: ['rstudio.open_source.stable.desktop.installer.windows.url'],
});
