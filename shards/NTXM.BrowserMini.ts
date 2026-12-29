export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'techxcelerate',
		repo: 'browser-mini',
	},
	urls: [
		'https://github.com/techxcelerate/browser-mini/releases/download/v{version}/NTXM_Browser_Mini_Setup_{version}.exe',
	],
});
