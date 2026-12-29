export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://downloads.zohocdn.com/notebook32-desktop/latest.yml',
	},
	urls: [
		'https://downloads.zohocdn.com/notebook32-desktop/Notebook-{version}.exe',
		'https://downloads.zohocdn.com/notebook-desktop/Notebook-{version}.exe',
	],
});
