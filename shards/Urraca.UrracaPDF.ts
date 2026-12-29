export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'urracapdf',
		repo: 'urraca-pdf',
	},
	urls: [
		'https://github.com/urracapdf/urraca-pdf/releases/download/v{version}/Urraca_{version}_x64-setup.exe',
	],
});
