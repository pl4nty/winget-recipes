export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kmiya-culti',
		repo: 'RLogin',
	},
	urls: [
		'https://github.com/kmiya-culti/RLogin/releases/download/{version}/rlogin_x32.zip',
		'https://github.com/kmiya-culti/RLogin/releases/download/{version}/rlogin_x64.zip',
	],
});
