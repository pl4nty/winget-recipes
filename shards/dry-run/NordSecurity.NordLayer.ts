export default defineShard({
	strategy: 'xml',
	version: '{version}.0',
	xml: {
		url: 'https://downloads.nordlayer.com/win/latest/update.xml',
		path: 'channels.0.channel.0.releases.0.release.0.version.0',
	},
	urls: ['https://downloads.nordlayer.com/win/latest/NordLayerSetup.exe'],
});
