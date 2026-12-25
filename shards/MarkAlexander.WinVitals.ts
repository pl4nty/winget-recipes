export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mark-alexander-hub',
		repo: 'winvitals',
	},
	urls: [
		'https://github.com/mark-alexander-hub/winvitals/releases/download/{github.rawTag}/WinVitals.exe',
	],
});
