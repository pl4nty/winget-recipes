export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://updates.digital-watchdog.com/digitalwatchdog/43047/',
		regex: /(?<build>\d+)\/windows\/dwspectrum-server-(?<version>\d+(?:\.\d+)+)-windows_x64\.exe/i,
	},
	urls: [
		'https://updates.digital-watchdog.com/digitalwatchdog/{captures.build}/windows/dwspectrum-server-{version}-windows_x64.exe',
	],
});
