export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alexbedca',
		repo: 'Alexbed-Light-Media-Player',
	},
	urls: [
		'https://github.com/alexbedca/Alexbed-Light-Media-Player/releases/download/v{version}/ALMP-v{version}-Portable.zip',
	],
});
