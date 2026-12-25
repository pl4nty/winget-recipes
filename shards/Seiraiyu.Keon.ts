export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://kisenon.com/dl/latest/manifest.json',
		path: 'cli_version',
	},
	urls: ['https://kisenon.com/dl/v{version}/keon-win-x64.exe'],
});
