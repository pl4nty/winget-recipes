export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://download.creativeforce.io/released-files.042024/prod/hue-uxp/win/latest.yml',
	},
	urls: [
		'https://download.creativeforce.io/released-files.042024/prod/hue-uxp/win/Hue-{version}-win.exe',
		'https://download.creativeforce.io/released-files.042024/prod/hue-uxp/win/Hue-{version}-win.msi',
	],
});
