export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenOrienteering',
		repo: 'mapper',
	},
	urls: [
		'https://github.com/OpenOrienteering/mapper/releases/download/v{version}/OpenOrienteering-Mapper-{version}-Windows-x86.exe',
		'https://github.com/OpenOrienteering/mapper/releases/download/v{version}/OpenOrienteering-Mapper-{version}-Windows-x64.exe',
	],
});
