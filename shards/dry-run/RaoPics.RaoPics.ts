export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'meetqy',
		repo: 'rao-pics',
	},
	urls: [
		'https://github.com/meetqy/rao-pics/releases/download/v{version}/Rao.Pics.Setup.{version}.exe',
	],
});
