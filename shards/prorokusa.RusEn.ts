export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'prorokusa',
		repo: 'RusEn-App',
	},
	urls: [
		'https://github.com/prorokusa/RusEn-App/releases/download/v{version}/RusEn_Setup_v{version}.exe',
	],
});
