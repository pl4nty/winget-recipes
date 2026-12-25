export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'honhimW',
		repo: 'ratisui',
	},
	urls: [
		'https://github.com/honhimW/ratisui/releases/download/{github.rawTag}/ratisui-windows-amd64.zip',
	],
});
