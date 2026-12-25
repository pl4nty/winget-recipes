export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fzf404',
		repo: 'Monit',
	},
	urls: [
		'https://github.com/fzf404/Monit/releases/download/{github.rawTag}/Monit-{version}-win-x64.exe',
	],
});
