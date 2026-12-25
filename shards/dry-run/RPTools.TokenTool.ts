export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RPTools',
		repo: 'TokenTool',
	},
	urls: [
		'https://github.com/RPTools/TokenTool/releases/download/{version}/TokenTool-{version}.msi',
	],
});
