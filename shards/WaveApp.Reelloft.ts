export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://reelloft.com/',
		regex: /Reelloft_(\d+(?:\.\d+)+)_x64-setup\.exe/i,
	},
	urls: [
		'https://dl.reelloft.com/v{version}/Reelloft_{version}_x64-setup.exe',
		'https://dl.reelloft.com/v{version}/Reelloft_{version}_arm64-setup.exe',
	],
});
