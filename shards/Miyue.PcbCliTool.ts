export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cc38324',
		repo: 'PcbCliTool',
	},
	urls: [
		'https://github.com/cc38324/PcbCliTool/releases/download/v{version}/easyedatool-{version}-windows-x64.zip',
	],
});
