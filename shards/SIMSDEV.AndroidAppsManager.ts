export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SimStm',
		repo: 'android-apps-manager',
	},
	urls: [
		'https://github.com/SimStm/android-apps-manager/releases/download/v{version}/AndroidAppsManager_{version}_windows-x64_nsis.exe',
		'https://github.com/SimStm/android-apps-manager/releases/download/v{version}/AndroidAppsManager_{version}_windows-arm64_nsis.exe',
	],
});
