export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'verticillum',
		repo: 'screen-lighting-control',
	},
	urls: [
		'https://github.com/verticillum/screen-lighting-control/releases/download/v{version}/slc.exe',
	],
});
