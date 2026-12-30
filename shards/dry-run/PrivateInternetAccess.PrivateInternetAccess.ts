export default defineShard({
	strategy: 'page-match',
	version: '{version}.0+{captures.build}',
	pageMatch: {
		url: 'https://www.privateinternetaccess.com/pages/changelog',
		regex: /pia-windows-x64-(?<version>\d+\.\d+)-(?<build>\d+)\.exe/i,
	},
	urls: [
		'https://installers.privateinternetaccess.com/download/pia-windows-x64-{version}-{captures.build}.exe',
		'https://installers.privateinternetaccess.com/download/pia-windows-arm64-{version}-{captures.build}.exe',
	],
});
