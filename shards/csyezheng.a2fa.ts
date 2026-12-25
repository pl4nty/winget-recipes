export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'csyezheng',
		repo: 'a2fa',
	},
	urls: [
		'https://github.com/csyezheng/a2fa/releases/download/{github.rawTag}/a2fa_Windows_x86_64.zip',
	],
});
