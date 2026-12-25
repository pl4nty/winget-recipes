export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zaps166',
		repo: 'QMPlay2',
	},
	urls: [
		'https://github.com/zaps166/QMPlay2/releases/download/{version}/QMPlay2-Win32-{version}-qt5.exe',
		'https://github.com/zaps166/QMPlay2/releases/download/{version}/QMPlay2-Win64-{version}.exe',
	],
});
