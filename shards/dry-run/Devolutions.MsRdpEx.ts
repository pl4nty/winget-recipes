export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Devolutions',
		repo: 'MsRdpEx',
	},
	urls: [
		'https://github.com/Devolutions/MsRdpEx/releases/download/v{version}/MsRdpEx-{version}-x64.msi',
		'https://github.com/Devolutions/MsRdpEx/releases/download/v{version}/MsRdpEx-{version}-x86.msi',
		'https://github.com/Devolutions/MsRdpEx/releases/download/v{version}/MsRdpEx-{version}-arm64.msi',
	],
});
