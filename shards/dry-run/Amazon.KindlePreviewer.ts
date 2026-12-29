export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://kindlepreviewer.s3.amazonaws.com/Update.xml',
		path: 'xml.0.content.0.update.0.windows.0._attributes.version',
	},
	urls: ['https://d2bzeorukaqrvt.cloudfront.net/KPR4/KindlePreviewerSetup.exe'],
});
