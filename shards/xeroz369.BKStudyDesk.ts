export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xeroz369',
		repo: 'bk-study-desk',
	},
	urls: [
		'https://github.com/xeroz369/bk-study-desk/releases/download/v{version}/BKStudyDesk-{version}-Setup-x64.exe',
		'https://github.com/xeroz369/bk-study-desk/releases/download/v{version}/BKStudyDesk-{version}-Setup-arm64.exe',
	],
});
