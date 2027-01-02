export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '2harshpandey',
		repo: 'ClipToast',
	},
	urls: [
		'https://github.com/2harshpandey/ClipToast/releases/download/v{version}/ClipToastSetup-v{version}.exe',
	],
});
