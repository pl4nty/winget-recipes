export default defineShard({
	strategy: 'json',
	version: '{version}.0',
	json: {
		url: 'https://updates.remoteripple.com/current-version',
		path: 'printableName',
	},
	urls: ['https://remoteripple.com/downloads/RemoteRipple-{version}-setup.exe'],
});
