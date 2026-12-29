export default {
	'WinsiderSS.SystemInformer': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'winsiderss',
			repo: 'systeminformer',
		},
		urls: [
			{
				url: 'https://github.com/winsiderss/systeminformer/releases/download/v{version}/systeminformer-{version}-release-setup.exe',
				overrides: {
					Architecture: 'neutral',
				},
			},
		],
	}),
	'WinsiderSS.SystemInformer.Canary': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'winsiderss',
			repo: 'si-builds',
		},
		urls: [
			{
				url: 'https://github.com/winsiderss/si-builds/releases/download/{github.rawTag}/systeminformer-build-canary-setup.exe',
				overrides: {
					Architecture: 'neutral',
				},
			},
		],
	}),
};
