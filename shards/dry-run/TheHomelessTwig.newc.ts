export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TheHomelessTwig',
		repo: 'newc-rs',
	},
	urls: [
		'https://github.com/TheHomelessTwig/newc-rs/releases/download/v{version}/newc-x86_64-windows.exe',
	],
});
