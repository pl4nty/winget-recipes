export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenjing1294',
		repo: 'LittleTips',
	},
	urls: [
		'https://github.com/chenjing1294/LittleTips/releases/download/v{version}/LT-{version}-x86.exe',
		'https://github.com/chenjing1294/LittleTips/releases/download/v{version}/LT-{version}-x64.exe',
	],
});
