export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://switchboard.bylalo.dev/version.json',
		path: 'version',
	},
	urls: ['https://files.bylalo.dev/Switchboard-{version}-setup.exe'],
});
