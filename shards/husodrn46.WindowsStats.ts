export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'husodrn46',
		repo: 'windows-stats',
	},
	urls: [
		'https://github.com/husodrn46/windows-stats/releases/download/v{version}/WindowsStats-{version}-x64.zip',
	],
});
