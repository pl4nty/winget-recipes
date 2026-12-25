export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ailuntx',
		repo: 'winmon',
	},
	urls: [
		'https://github.com/ailuntx/winmon/releases/download/{github.rawTag}/winmon-windows-x64.zip',
	],
});
