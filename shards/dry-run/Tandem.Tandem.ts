export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.todesktop.com/200527auaqaacsy/td-latest.json',
		path: 'version',
	},
	urls: [
		'artifacts.nsis.ia32.url',
		'artifacts.nsis.x64.url',
		'artifacts.msi.ia32.url',
		'artifacts.msi.x64.url',
	],
});
