export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'artempyanykh',
		repo: 'marksman',
	},
	urls: ['https://github.com/artempyanykh/marksman/releases/download/{version}/marksman.exe'],
});
