export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wmp666',
		repo: 'Speed_Bump',
	},
	urls: [
		'https://github.com/wmp666/Speed_Bump/releases/download/{version}/Speed_Bump_Setup_{version}.exe',
	],
});
