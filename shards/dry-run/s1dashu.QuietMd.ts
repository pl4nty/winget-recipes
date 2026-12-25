export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 's1dashu',
		repo: 'quiet-md',
	},
	urls: [
		'https://github.com/s1dashu/quiet-md/releases/download/v{version}/quiet-md-{version}-windows-x64-setup.exe',
	],
});
