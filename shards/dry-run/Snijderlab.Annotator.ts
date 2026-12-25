export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'snijderlab',
		repo: 'annotator',
	},
	urls: [
		'https://github.com/snijderlab/annotator/releases/download/v{version}/Annotator_{version}_x64-setup.exe',
		'https://github.com/snijderlab/annotator/releases/download/v{version}/Annotator_{version}_x64_en-US.msi',
	],
});
