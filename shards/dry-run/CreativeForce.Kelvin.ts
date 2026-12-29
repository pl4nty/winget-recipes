export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://download.creativeforce.io/released-files.042024/prod/kelvin/win/latest.yml',
	},
	urls: [
		'https://download.creativeforce.io/released-files.042024/prod/kelvin/win/Kelvin-{version}-win.exe',
		'https://download.creativeforce.io/released-files.042024/prod/kelvin/win/Kelvin-{version}-win.msi',
	],
});
