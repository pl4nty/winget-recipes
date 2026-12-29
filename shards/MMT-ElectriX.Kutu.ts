export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MMT-Software',
		repo: 'kutu',
	},
	urls: [
		'https://github.com/MMT-Software/kutu/releases/download/v{version}/Kutu-Setup.exe',
	],
});
