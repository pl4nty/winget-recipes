export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Unknownuserfrommars',
		repo: 'win-quickrun',
	},
	urls: [
		'https://github.com/Unknownuserfrommars/win-quickrun/releases/download/v{version}/quickrun.exe',
	],
});
