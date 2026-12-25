export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tecnocrata',
		repo: 'deps-cop',
	},
	urls: ['https://github.com/tecnocrata/deps-cop/releases/download/{github.rawTag}/depscop.exe'],
});
