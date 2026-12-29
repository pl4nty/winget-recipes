export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'studzt',
		repo: 'SmapIt',
	},
	urls: [
		'https://github.com/studzt/SmapIt/releases/download/v{version}/SmapIt-v{version}.exe',
	],
});
