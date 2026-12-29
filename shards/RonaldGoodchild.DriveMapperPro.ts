export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ronaldgoodchild',
		repo: 'drivemapper-pro',
	},
	urls: [
		'https://github.com/ronaldgoodchild/drivemapper-pro/releases/download/v{version}/DriveMapper-Pro-{version}-win64.exe',
	],
});
