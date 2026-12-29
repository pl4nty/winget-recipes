export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mono-project.com/download/stable/',
		regex:
			/(?<build>[\d._]+)\/windows-installer\/mono-(?<version>\d+(?:\.\d+)+)-gtksharp-(?<part2>[\d._]+)-win32-0\.msi/i,
	},
	urls: [
		'https://download.mono-project.com/archive/{captures.build}/windows-installer/mono-{version}-gtksharp-{captures.part2}-win32-0.msi',
		'https://download.mono-project.com/archive/{captures.build}/windows-installer/mono-{version}-x64-0.msi',
	],
});
