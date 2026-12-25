export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shizgnit',
		repo: 'tachikoma',
	},
	urls: [
		'https://github.com/shizgnit/tachikoma/releases/download/v{version}/tachikoma-{version}-windows-x64.zip',
	],
});
