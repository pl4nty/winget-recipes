export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'STY1001',
		repo: 'Unowhy-Tools',
	},
	urls: [
		'https://github.com/STY1001/Unowhy-Tools/releases/download/v{version}/Unowhy.Tools.{version}.Installer.exe',
	],
});
