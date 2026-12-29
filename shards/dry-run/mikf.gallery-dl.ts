export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://codeberg.org/api/v1/repos/mikf/gallery-dl/releases/latest',
		path: 'tag_name',
	},
	urls: [
		'https://codeberg.org/mikf/gallery-dl/releases/download/v{version}/gallery-dl_x86.exe',
		'https://codeberg.org/mikf/gallery-dl/releases/download/v{version}/gallery-dl.exe',
	],
});
