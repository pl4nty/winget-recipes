export default {
	'Ferdium.Ferdium': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ferdium',
			repo: 'ferdium-app',
		},
		urls: [
			'https://github.com/ferdium/ferdium-app/releases/download/{github.rawTag}/Ferdium-win-AutoSetup-{version}-arm64.exe',
			'https://github.com/ferdium/ferdium-app/releases/download/{github.rawTag}/Ferdium-win-AutoSetup-{version}-ia32.exe',
			'https://github.com/ferdium/ferdium-app/releases/download/{github.rawTag}/Ferdium-win-AutoSetup-{version}-x64.exe',
		],
	}),
	'Ferdium.Ferdium.Nightly': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'ferdium',
			repo: 'ferdium-app',
			method: 'api-list',
			kind: 'prerelease',
		},
		urls: [
			'https://github.com/ferdium/ferdium-app/releases/download/{github.rawTag}/Ferdium-win-AutoSetup-{version}-arm64.exe',
			'https://github.com/ferdium/ferdium-app/releases/download/{github.rawTag}/Ferdium-win-AutoSetup-{version}-x64.exe',
		],
	}),
};
