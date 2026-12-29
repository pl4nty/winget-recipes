export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'epatels',
		repo: 'CK-OCRmyPDF',
	},
	urls: [
		'https://github.com/epatels/CK-OCRmyPDF/releases/download/v{version}/CK_OCRmyPDF_Setup_{version}_x64.exe',
	],
});
