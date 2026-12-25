export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NickvisionApps',
		repo: 'Parabolic',
	},
	urls: [
		'https://github.com/NickvisionApps/Parabolic/releases/download/{version}/NickvisionParabolicSetup.exe',
		'https://github.com/NickvisionApps/Parabolic/releases/download/{version}/NickvisionParabolicSetup-arm64.exe',
	],
});
