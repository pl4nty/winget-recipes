export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://update.studio3t.com/win-x64/updates.xml',
		path: 'updateDescriptor.0.entry.0._attributes.newVersion',
	},
	urls: ['https://download.studio3t.com/studio-3t/windows/{version}/studio-3t-x64.zip'],
});
