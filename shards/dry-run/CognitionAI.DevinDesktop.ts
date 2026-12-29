export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.devin.ai/desktop/changelog',
		regex:
			/(?<build>[0-9a-f]+)-(?<part2>[0-9a-f]+)\/DevinUserSetup-x64-(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://windsurf-stable.codeiumdata.com/win32-x64-user/stable/{captures.build}-{captures.part2}/DevinUserSetup-x64-{version}.exe',
		'https://windsurf-stable.codeiumdata.com/win32-x64/stable/{captures.build}-{captures.part2}/DevinSetup-x64-{version}.exe',
		'https://windsurf-stable.codeiumdata.com/win32-arm64-user/stable/{captures.build}-{captures.part2}/DevinUserSetup-arm64-{version}.exe',
		'https://windsurf-stable.codeiumdata.com/win32-arm64/stable/{captures.build}-{captures.part2}/DevinSetup-arm64-{version}.exe',
	],
});
