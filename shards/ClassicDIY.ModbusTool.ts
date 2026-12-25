export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ClassicDIY',
		repo: 'ModbusTool',
	},
	urls: [
		'https://github.com/ClassicDIY/ModbusTool/releases/download/{github.rawTag}/ModbusTool.msi',
	],
});
