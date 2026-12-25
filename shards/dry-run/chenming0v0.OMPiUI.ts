export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenming0v0',
		repo: 'OMPiUI',
	},
	urls: [
		'https://github.com/chenming0v0/OMPiUI/releases/download/v{version}/OMPiUI_{version}_x64-setup-lite.exe',
	],
});
