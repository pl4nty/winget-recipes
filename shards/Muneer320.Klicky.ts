export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Muneer320',
		repo: 'klicky',
	},
	urls: [
		'https://github.com/Muneer320/klicky/releases/download/v{version}/klicky-{version}-windows-x64-setup.exe',
	],
});
