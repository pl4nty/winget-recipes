export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://panel.flipbuilder.com/client/other/getVersion.php',
		path: 'corporate.windows.newVersion',
	},
	urls: ['https://static.flipbuilder.com/download/flippdf2/Flip_PDF_Plus_Corp_x64.zip'],
});
