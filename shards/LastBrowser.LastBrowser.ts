export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Loggableim',
		repo: 'lastbrowser',
	},
	urls: [
		'https://github.com/Loggableim/lastbrowser/releases/download/v{version}/Lastbrowser-{version}-x64-setup.exe',
	],
});
