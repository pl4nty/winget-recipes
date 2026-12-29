export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Yasuhiro0328',
		repo: 'KiraDock',
	},
	urls: [
		'https://github.com/Yasuhiro0328/KiraDock/releases/download/v{version}/KiraDock-Setup-{version}.exe',
	],
});
