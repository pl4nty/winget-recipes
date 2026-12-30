export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jjshanks',
		repo: 'guise',
	},
	urls: ['https://github.com/jjshanks/guise/releases/download/{github.rawTag}/guise.exe'],
});
