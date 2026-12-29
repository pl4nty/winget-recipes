export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'canokeys',
		repo: 'canokey-console',
	},
	urls: [
		'https://github.com/canokeys/canokey-console/releases/download/v{version}/canokey-console-{version}-windows-x64.zip',
	],
});
