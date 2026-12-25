export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thulasiramk-2310',
		repo: 'Evolith',
	},
	urls: [
		'https://github.com/thulasiramk-2310/Evolith/releases/download/{github.rawTag}/evolith-windows-x64.zip',
	],
});
