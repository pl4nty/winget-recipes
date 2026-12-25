export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'milkytracker',
		repo: 'MilkyTracker',
	},
	urls: [
		'https://github.com/milkytracker/MilkyTracker/releases/download/v{version}/milkytracker-{version}-win32.zip',
		'https://github.com/milkytracker/MilkyTracker/releases/download/v{version}/milkytracker-{version}-win64.zip',
	],
});
