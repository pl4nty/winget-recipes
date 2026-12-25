export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AriesOxO',
		repo: 'piz',
	},
	urls: [
		'https://github.com/AriesOxO/piz/releases/download/v{version}/piz-x86_64-pc-windows-msvc.msi',
		'https://github.com/AriesOxO/piz/releases/download/v{version}/piz-x86_64-pc-windows-msvc.zip',
	],
});
