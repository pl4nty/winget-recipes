export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'endless-sky',
		repo: 'endless-sky',
	},
	urls: [
		'https://github.com/endless-sky/endless-sky/releases/download/v{version}/EndlessSky-win32-v{version}.zip',
		'https://github.com/endless-sky/endless-sky/releases/download/v{version}/EndlessSky-win64-v{version}.zip',
		'https://github.com/endless-sky/endless-sky/releases/download/v{version}/EndlessSky-v{version}-win32-setup.exe',
		'https://github.com/endless-sky/endless-sky/releases/download/v{version}/EndlessSky-v{version}-win64-setup.exe',
	],
});
