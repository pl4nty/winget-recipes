export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LMMS',
		repo: 'lmms',
	},
	urls: [
		'https://github.com/LMMS/lmms/releases/download/v{version}/lmms-{version}-win32.exe',
		'https://github.com/LMMS/lmms/releases/download/v{version}/lmms-{version}-win64.exe',
	],
});
