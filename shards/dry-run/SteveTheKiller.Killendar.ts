export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SteveTheKiller',
		repo: 'Killendar',
	},
	urls: ['https://github.com/SteveTheKiller/Killendar/releases/download/v{version}/Killendar.exe'],
});
