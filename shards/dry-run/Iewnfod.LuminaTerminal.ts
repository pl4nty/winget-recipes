export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iewnfod',
		repo: 'lumina-terminal',
	},
	urls: [
		'https://github.com/iewnfod/lumina-terminal/releases/download/v{version}/Lumina.Terminal_{version}_x64-setup.exe',
		'https://github.com/iewnfod/lumina-terminal/releases/download/v{version}/Lumina.Terminal_{version}_x64_en-US.msi',
	],
});
