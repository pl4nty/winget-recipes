export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tomclanc',
		repo: 'GestureSignv2',
	},
	urls: [
		'https://github.com/Tomclanc/GestureSignv2/releases/download/v{version}/GestureSign-V2-{version}-x64.msi',
		'https://github.com/Tomclanc/GestureSignv2/releases/download/v{version}/GestureSign-V2-{version}-arm64.msi',
	],
});
