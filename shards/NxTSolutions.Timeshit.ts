export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NoahNxT',
		repo: 'Toggl2Timeshit',
	},
	urls: [
		'https://github.com/NoahNxT/Toggl2Timeshit/releases/download/v{version}/timeshit-windows.zip',
	],
});
