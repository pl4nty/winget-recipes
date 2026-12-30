export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fballiano',
		repo: 'drivecraft',
	},
	urls: [
		'https://github.com/fballiano/drivecraft/releases/download/v{version}/DriveCraft-{version}-windows-x64-setup.exe',
		'https://github.com/fballiano/drivecraft/releases/download/v{version}/DriveCraft-{version}-windows-arm64-setup.exe',
	],
});
