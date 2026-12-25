export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eoyilmaz',
		repo: 'displaycal-py3',
	},
	urls: [
		'https://github.com/eoyilmaz/displaycal-py3/releases/download/{version}/DisplayCAL-{version}-Windows-x64.exe',
		'https://github.com/eoyilmaz/displaycal-py3/releases/download/{version}/DisplayCAL-{version}-Windows-arm64.exe',
	],
});
