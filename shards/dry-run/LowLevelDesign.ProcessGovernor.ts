export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lowleveldesign',
		repo: 'process-governor',
	},
	urls: [
		'https://github.com/lowleveldesign/process-governor/releases/download/{version}/procgov.zip',
	],
});
