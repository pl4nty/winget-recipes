export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://multicommander.com/updates/version.xml',
		path: 'updates.0.multicommander.0.stable.0._attributes.version',
	},
	urls: [
		'https://multicommander.com/files/updates/MultiCommander_win32_({version}).exe',
		'https://multicommander.com/files/updates/MultiCommander_x64_({version}).exe',
	],
});
