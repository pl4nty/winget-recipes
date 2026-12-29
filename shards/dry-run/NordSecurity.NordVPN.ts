export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://downloads.nordcdn.com/apps/windows/meta/NordVPN/latest/versionv2.xml',
		path: 'channels.0.channel.0.releases.0.release.0.version.0',
	},
	urls: ['https://downloads.nordcdn.com/apps/windows/NordVPN/{version}/NordVPNInstall.exe'],
});
