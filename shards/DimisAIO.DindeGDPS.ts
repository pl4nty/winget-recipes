export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DimisAIO',
		repo: 'DindeGDPS-Launcher',
	},
	urls: [
		'https://github.com/DimisAIO/DindeGDPS-Launcher/releases/download/{version}/DindeGDPS.exe',
	],
});
