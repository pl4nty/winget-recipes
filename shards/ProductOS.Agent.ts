export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'productos-technology',
		repo: 'productos-agent',
	},
	urls: [
		'https://github.com/productos-technology/productos-agent/releases/download/v{version}/productos-agent_{version}_windows_amd64.zip',
		'https://github.com/productos-technology/productos-agent/releases/download/v{version}/productos-agent_{version}_windows_arm64.zip',
	],
});
