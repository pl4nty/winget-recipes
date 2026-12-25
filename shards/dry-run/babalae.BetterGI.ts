export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'babalae',
		repo: 'better-genshin-impact',
	},
	urls: [
		'https://github.com/babalae/better-genshin-impact/releases/download/{version}/BetterGI.Install.{version}.exe',
	],
});
