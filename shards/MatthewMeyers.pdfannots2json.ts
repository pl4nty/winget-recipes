export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mgmeyers',
		repo: 'pdfannots2json',
	},
	urls: [
		'https://github.com/mgmeyers/pdfannots2json/releases/download/{version}/pdfannots2json.Windows.x64.zip',
	],
});
