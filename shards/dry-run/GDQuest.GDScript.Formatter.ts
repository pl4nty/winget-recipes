export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GDQuest',
		repo: 'GDScript-formatter',
	},
	urls: [
		'https://github.com/GDQuest/GDScript-formatter/releases/download/{version}/gdscript-formatter-{version}-windows-x86_64.exe.zip',
		'https://github.com/GDQuest/GDScript-formatter/releases/download/{version}/gdscript-formatter-{version}-windows-aarch64.exe.zip',
	],
});
