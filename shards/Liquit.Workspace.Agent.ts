export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.liquit.com/updates/liquitworkspace/production.json',
		regex:
			/[\s\S]*release\/3\.9\/(?<build>\d+)\/Liquit-Workspace-Server-(?<version>3\.9\.\d+\.\d+)\.zip/i,
	},
	urls: [
		{
			url: 'https://download.liquit.com/release/3.9/{captures.build}/Liquit-Workspace-Agent-{version}.msi',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
