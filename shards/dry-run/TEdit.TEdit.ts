export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TEdit',
		repo: 'Terraria-Map-Editor',
	},
	urls: [
		'https://github.com/TEdit/Terraria-Map-Editor/releases/download/{version}/TEdit-stable-Setup.exe',
		{
			url: 'https://github.com/TEdit/Terraria-Map-Editor/releases/download/{version}/TEdit-stable-Portable.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
