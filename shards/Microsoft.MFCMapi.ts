export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'mfcmapi',
	},
	urls: [
		'https://github.com/microsoft/mfcmapi/releases/download/{version}/MFCMAPI.exe.{version}.zip',
		'https://github.com/microsoft/mfcmapi/releases/download/{version}/MFCMAPI.x64.exe.{version}.zip',
	],
});
