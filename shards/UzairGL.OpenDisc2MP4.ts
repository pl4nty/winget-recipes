export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'UzairGL',
		repo: 'OpenDisc2MP4',
	},
	urls: [
		'https://github.com/UzairGL/OpenDisc2MP4/releases/download/v{version}/OpenDisc2MP4.Cli.exe',
	],
});
