export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BlazekWasTaken',
		repo: 'timesheet-tray-net',
	},
	urls: [
		'https://github.com/BlazekWasTaken/timesheet-tray-net/releases/download/{github.rawTag}/timesheet-tray-net.msi',
	],
});
