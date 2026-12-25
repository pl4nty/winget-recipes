export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sibexico',
		repo: 'Trusty',
	},
	urls: [
		'https://github.com/sibexico/Trusty/releases/download/v{version}/trusty_{version}_windows_x86_64.exe',
	],
});
