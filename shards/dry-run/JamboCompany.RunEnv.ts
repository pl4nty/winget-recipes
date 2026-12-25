export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Jambo-company',
		repo: 'win-desktop-releases',
	},
	urls: [
		'https://github.com/Jambo-company/win-desktop-releases/releases/download/v{version}/RunEnv.Desktop-{version}-win-x64.exe',
	],
});
