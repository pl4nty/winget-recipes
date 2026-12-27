export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DynamoRIO',
		repo: 'drmemory',
		tagRegex: /^cronbuild\-/,
	},
	urls: [
		'https://github.com/DynamoRIO/drmemory/releases/download/{github.rawTag}/DrMemory-Windows-{version}.msi',
		{
			url: 'https://github.com/DynamoRIO/drmemory/releases/download/{github.rawTag}/DrMemory-Windows-{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: [
				'bin64/drconfig.exe',
				'bin64/drltrace.exe',
				'bin64/drmemory.exe',
				'bin64/drstrace.exe',
				'bin64/symquery.exe',
				'bin64/winsyms.exe',
			],
		},
	],
});
