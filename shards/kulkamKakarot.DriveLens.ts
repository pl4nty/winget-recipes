export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kulkamKakarot',
		repo: 'drivelens',
	},
	urls: [
		'https://github.com/kulkamKakarot/drivelens/releases/download/{github.rawTag}/DriveLens.Setup.{version}.exe',
	],
});
