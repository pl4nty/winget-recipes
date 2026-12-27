export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nitinya9av',
		repo: 'campus-connect',
	},
	urls: [
		'https://github.com/nitinya9av/campus-connect/releases/download/{github.rawTag}/campus-connect.exe',
	],
});
