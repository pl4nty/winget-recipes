export default {
	'CozyCloud.CozyDrive': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'cozy-labs',
			repo: 'cozy-desktop',
		},
		urls: [
			'https://github.com/cozy-labs/cozy-desktop/releases/download/{github.rawTag}/Twake-Desktop-Setup.exe',
		],
	}),
	'CozyCloud.CozyDrive.Beta': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'cozy-labs',
			repo: 'cozy-desktop',
			method: 'api-list',
			kind: 'prerelease',
		},
		urls: [
			'https://github.com/cozy-labs/cozy-desktop/releases/download/{github.rawTag}/Twake-Desktop-Setup.exe',
		],
	}),
};
