export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DEVMIHEY',
		repo: 'SvitloAlertChecker',
	},
	urls: [
		'https://github.com/DEVMIHEY/SvitloAlertChecker/releases/download/v{version}/SvitloAlertChecker.exe',
	],
});
