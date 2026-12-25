export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HenriWahl',
		repo: 'Nagstamon',
	},
	urls: [
		'https://github.com/HenriWahl/Nagstamon/releases/download/v{version}/Nagstamon-{version}-win32_setup.exe',
		'https://github.com/HenriWahl/Nagstamon/releases/download/v{version}/Nagstamon-{version}-win64_setup.exe',
	],
});
