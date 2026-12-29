export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://git.sbdevelopment.tech/SBDeveloper/medley/releases',
		regex: /v(\d+(?:\.\d+)+)\/medley_\d+(?:\.\d+)+_windows_x86_64-setup\.exe/i,
	},
	urls: [
		'https://git.sbdevelopment.tech/SBDeveloper/medley/releases/download/v{version}/medley_{version}_windows_x86_64-setup.exe',
	],
});
