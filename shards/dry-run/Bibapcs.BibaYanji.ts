export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Bibapcs',
		repo: 'BibaYanji',
	},
	urls: [
		'https://github.com/Bibapcs/BibaYanji/releases/download/v{version}/BibaYanjiSetup-v{version}.exe',
	],
});
