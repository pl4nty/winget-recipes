export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Feodor2',
		repo: 'Mypal68',
	},
	urls: [
		'https://github.com/Feodor2/Mypal68/releases/download/{version}/mypal-{version}.en-US.win64.zip',
		'https://github.com/Feodor2/Mypal68/releases/download/{version}/mypal-{version}.en-US.win32.zip',
	],
});
