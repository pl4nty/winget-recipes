export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'imartincei',
		repo: 'CalcpadCE',
	},
	urls: [
		'https://github.com/imartincei/CalcpadCE/releases/download/{github.rawTag}/CalcpadCE-setup-{version}.exe',
	],
});
