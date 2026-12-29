export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://s3.amazonaws.com/ddagent-windows-stable/installers_v2.json',
		regex:
			/"(?<version>\d+\.\d+\.\d+)-(?<build>\d+)":\s*\{\s*"x86_64":\s*\{\s*"url":\s*"(?<url>[^"]+)"\s*\}\s*\}\s*\}/i,
	},
	version: '{version}.{captures.build}',
	urls: ['{captures.url}'],
});
