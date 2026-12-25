export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thebookisclosed',
		repo: 'ViVe',
	},
	urls: [
		'https://github.com/thebookisclosed/ViVe/releases/download/{github.rawTag}/ViVeTool-v{version}-IntelAmd.zip',
		'https://github.com/thebookisclosed/ViVe/releases/download/{github.rawTag}/ViVeTool-v{version}-SnapdragonArm64.zip',
	],
});
