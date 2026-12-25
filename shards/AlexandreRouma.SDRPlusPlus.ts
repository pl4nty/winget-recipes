export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlexandreRouma',
		repo: 'SDRPlusPlus',
		method: 'api-sort',
	},
	urls: [
		'https://github.com/AlexandreRouma/SDRPlusPlus/releases/download/{github.rawTag}/sdrpp_windows_x64.zip',
	],
});
