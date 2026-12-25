export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RimSort',
		repo: 'RimSort',
	},
	urls: [
		'https://github.com/RimSort/RimSort/releases/download/v{version}/RimSort-v{version}-Windows_x86_64.msi',
	],
});
