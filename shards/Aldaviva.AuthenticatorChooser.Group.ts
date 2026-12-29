export default {
	'Aldaviva.AuthenticatorChooser': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Aldaviva',
			repo: 'AuthenticatorChooser',
		},
		urls: [
			'https://github.com/Aldaviva/AuthenticatorChooser/releases/download/{github.rawTag}/AuthenticatorChooser-win-arm64.zip',
			'https://github.com/Aldaviva/AuthenticatorChooser/releases/download/{github.rawTag}/AuthenticatorChooser-win-x64.zip',
		],
	}),
	'Aldaviva.AuthenticatorChooser.Prerelease': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Aldaviva',
			repo: 'AuthenticatorChooser',
			method: 'api-list',
			kind: 'prerelease',
		},
		urls: [
			'https://github.com/Aldaviva/AuthenticatorChooser/releases/download/{github.rawTag}/AuthenticatorChooser-win-arm64.zip',
			'https://github.com/Aldaviva/AuthenticatorChooser/releases/download/{github.rawTag}/AuthenticatorChooser-win-x64.zip',
		],
	}),
};
