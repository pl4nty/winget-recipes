export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HammerPDF',
		repo: 'Smart-Scientific-Reader',
	},
	urls: [
		'https://github.com/HammerPDF/Smart-Scientific-Reader/releases/download/{github.rawTag}/Hammer.PDF-win-{version}.exe',
	],
});
