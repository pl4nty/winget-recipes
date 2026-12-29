export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ifoknr',
		repo: 'FastbootStudio',
	},
	urls: [
		'https://github.com/ifoknr/FastbootStudio/releases/download/v{version}/FastbootStudio-v{version}-win-x64.zip',
	],
});
