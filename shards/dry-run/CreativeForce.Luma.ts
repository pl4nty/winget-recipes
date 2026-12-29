export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://download.creativeforce.io/released-files.042024/prod/luma/win/latest.yml',
	},
	urls: [
		'https://download.creativeforce.io/released-files.042024/prod/luma/win/Luma-{version}-win.exe',
		'https://download.creativeforce.io/released-files.042024/prod/luma/win/Luma-{version}-win.msi',
	],
});
