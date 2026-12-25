export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Aldaviva',
		repo: 'AuthenticatorChooser',
	},
	urls: [
		'https://github.com/Aldaviva/AuthenticatorChooser/releases/download/{github.rawTag}/AuthenticatorChooser-win-arm64.zip',
		'https://github.com/Aldaviva/AuthenticatorChooser/releases/download/{github.rawTag}/AuthenticatorChooser-win-x64.zip',
	],
});
