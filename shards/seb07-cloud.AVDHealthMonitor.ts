export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'seb07-cloud',
		repo: 'avd-health-monitor',
		tagRegex: /^avd-health-monitor-v/,
	},
	urls: [
		'https://github.com/seb07-cloud/avd-health-monitor/releases/download/{github.rawTag}/AVD.Health.Monitor_{version}_x64_en-US.msi',
		'https://github.com/seb07-cloud/avd-health-monitor/releases/download/{github.rawTag}/AVD.Health.Monitor_{version}_x64-setup.exe',
	],
});
