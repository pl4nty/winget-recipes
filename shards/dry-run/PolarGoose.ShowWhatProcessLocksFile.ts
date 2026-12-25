export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PolarGoose',
		repo: 'ShowWhatProcessLocksFile',
	},
	urls: [
		'https://github.com/PolarGoose/ShowWhatProcessLocksFile/releases/download/v{version}/ShowWhatProcessLocksFile_x64.zip',
		'https://github.com/PolarGoose/ShowWhatProcessLocksFile/releases/download/v{version}/ShowWhatProcessLocksFile_ARM64.zip',
	],
});
