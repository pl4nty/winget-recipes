export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CESNET',
		repo: 'UltraGrid',
	},
	urls: [
		'https://github.com/CESNET/UltraGrid/releases/download/v{version}/UltraGrid-{version}-win64.zip',
	],
});
