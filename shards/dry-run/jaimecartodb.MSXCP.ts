export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jaimecartodb',
		repo: 'msxcp-installer',
	},
	urls: [
		'https://github.com/jaimecartodb/msxcp-installer/releases/download/v{version}/MSXCP-{version}.zip',
	],
});
